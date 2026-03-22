// js/main.js
let scene, camera, renderer, starGroup;

function init3D() {
    // Verificamos si la librería cargó correctamente
    if (typeof THREE === 'undefined') {
        console.error("ERROR: Three.js no se ha cargado. Revisa el orden de tus scripts en index.html");
        return;
    }

    // 1. ESCENA
    scene = new THREE.Scene();
    
    // 2. CÁMARA
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 80; // Un poco más lejos para ver todo mejor

    // 3. RENDERIZADOR
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    document.body.appendChild(renderer.domElement);

    // 4. GRUPO DE ELEMENTOS
    starGroup = new THREE.Group();
    scene.add(starGroup);

    const loader = new THREE.TextureLoader();

    // Rutas exactas (basadas en tu carpeta js/assets/images/)
    // IMPORTANTE: Asegúrate de que los nombres de archivos sean exactos
    const paths = [
        'assets/images/girasol.png',
        'assets/images/girasol2.png',
        'assets/images/girasol 3.png',
        'assets/images/girasol 4.png',
        'assets/images/cisarysar.png',
        'assets/images/cisarysar2.png'
    ];

    paths.forEach((path) => {
        loader.load(path, 
            (texture) => {
                console.log("Imagen cargada con éxito:", path);
                for (let i = 0; i < 40; i++) {
                    const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
                    const sprite = new THREE.Sprite(material);
                    
                    const r = 120;
                    sprite.position.set(
                        (Math.random() - 0.5) * r,
                        (Math.random() - 0.5) * r,
                        (Math.random() - 0.5) * r
                    );

                    // Si es tu tarjeta, que sea más grande
                    if(path.includes('toma')) {
                        sprite.scale.set(18, 8, 1);
                    } else {
                        sprite.scale.set(6, 6, 1);
                    }
                    
                    starGroup.add(sprite);
                }
            },
            undefined,
            (err) => {
                console.warn("No se pudo cargar:", path, ". Usando cubo de prueba.");
                // PLAN B: Si no carga la imagen, ponemos un cubito para saber que el 3D funciona
                const mat = new THREE.MeshBasicMaterial({ color: 0xffff00 });
                const cube = new THREE.Mesh(geo, mat);
                cube.position.set(Math.random()*20, 0, 0);
                scene.add(cube);
            }
        );
    });

    animate();
}

function animate() {
    requestAnimationFrame(animate);
    if (starGroup) {
        starGroup.rotation.y += 0.003;
        starGroup.rotation.x += 0.001;
    }
    renderer.render(scene, camera);
}

// Iniciar cuando el DOM esté listo
window.onload = init3D;

// Ajuste de ventana
window.addEventListener('resize', () => {
    if(camera && renderer) {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }
});


// Busca la parte final del loader.load y déjala así:
undefined,
(err) => {
    console.warn("No se pudo cargar:", path);
    // Ya no usamos el cubo de prueba para evitar el error de 'geo'
}