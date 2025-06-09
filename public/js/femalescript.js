// Asegúrate de que este script se ejecute solo cuando el DOM esté listo y el contenedor exista

(function () {
    // Espera a que el DOM esté listo y el contenedor exista
    function waitForContainerAndInit() {
        var tries = 0;
        function tryInit() {
            var container = document.getElementById('container');
            if (container) {
                main(container);
            } else if (tries < 50) {
                tries++;
                setTimeout(tryInit, 100);
            }
        }
        tryInit();
    }

    function main(container) {
        var SCREEN_WIDTH = window.innerWidth;
        var SCREEN_HEIGHT = window.innerHeight;

        var camera, scene, renderer, controls, character;
        var mesh;
        var mouseX = 0, mouseY = 0;
        var windowHalfX = window.innerWidth / 2;
        var windowHalfY = window.innerHeight / 2;
        var clock = new THREE.Clock();
        var gui, skinConfig, morphConfig;

        init();
        animate();

        function init() {
            // Usa el contenedor pasado como argumento
            camera = new THREE.PerspectiveCamera(30, window.innerWidth / window.innerHeight, 1, 100000);
            camera.position.set(-9.50, 3028.228, 3324.432);

            scene = new THREE.Scene();

            // LIGHTS
            var light = new THREE.DirectionalLight(0xffffff, 1);
            light.position.set(13, 5, 0);
            scene.add(light);

            // RENDERER
            renderer = new THREE.WebGLRenderer({ antialias: true });
            renderer.setSize(SCREEN_WIDTH, SCREEN_HEIGHT);
            renderer.setClearColor(0xffffff);
            container.appendChild(renderer.domElement);

            // CHARACTER
            if (typeof UCSCharacter !== "undefined") {
                character = new UCSCharacter();
            } else if (typeof THREE.prototype === "function") {
                character = new THREE.prototype();
            } else {
                console.error("No UCSCharacter or THREE.prototype found!");
                return;
            }

            character.onLoadComplete = function () {
                console.log("Load Complete");
                console.log(character.numSkins + " skins and " + character.numMorphs + " morphtargets loaded.");
                gui = new dat.GUI();
                setupMorphsGUI();
                gui.width = 300;
                gui.open();
            };

            // Carga el JSON de configuración (ruta absoluta)
            var loader = new THREE.XHRLoader();
            loader.load("/models/skinned/femaleconfig.json", function (text) {
                var config = JSON.parse(text);
                character.loadParts(config);
                scene.add(character.root);
            });

            window.addEventListener('resize', onWindowResize, false);

            // OrbitControls debe estar disponible globalmente
            if (typeof THREE.OrbitControls !== "undefined") {
                controls = new THREE.OrbitControls(camera, renderer.domElement);
                controls.center = new THREE.Vector3(0, 3000, 0);
                controls.addEventListener('change', render);
            } else {
                console.error("OrbitControls not found!");
            }
        }

        function setupMorphsGUI() {
            var morphGui = gui.addFolder("Morphs");
            morphConfig = {};

            var morphCallback = function (index) {
                return function () {
                    character.updateMorphs(morphConfig);
                }
            };

            for (var i = 0; i < character.numMorphs; i++) {
                var morphName = character.morphs[i];
                morphConfig[morphName] = character.morphslimit[i];
            }

            for (var i = 0; i < character.numMorphs; i++) {
                morphGui.add(morphConfig, character.morphs[i])
                    .min(character.morphslowlimit[i])
                    .max(character.morphshighlimit[i])
                    .onChange(morphCallback(i));
            }

            morphGui.open();
        }

        function onWindowResize() {
            windowHalfX = window.innerWidth / 2;
            windowHalfY = window.innerHeight / 2;

            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();

            renderer.setSize(window.innerWidth, window.innerHeight);
        }

        function animate() {
            requestAnimationFrame(animate);
            if (controls && typeof controls.update === "function") controls.update();
            render();
        }

        function render() {
            renderer.render(scene, camera);
        }
    }

    // Inicia el proceso
    if (document.readyState === "complete" || document.readyState === "interactive") {
        waitForContainerAndInit();
    } else {
        document.addEventListener("DOMContentLoaded", waitForContainerAndInit);
    }
})();