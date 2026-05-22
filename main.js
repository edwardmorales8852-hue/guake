import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.158/build/three.module.js'

const canvas = document.querySelector('.webgl')

const scene = new THREE.Scene()

scene.background = new THREE.Color('#141414')

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100
)

camera.position.set(0, 1, 6)

scene.add(camera)

const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true
})

renderer.setSize(window.innerWidth, window.innerHeight)

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

renderer.shadowMap.enabled = true

const mainGeometry = new THREE.TorusKnotGeometry(1, 0.35, 200, 32)

const sphereGeometry = new THREE.SphereGeometry(0.4, 64, 64)

const coneGeometry = new THREE.ConeGeometry(0.5, 1, 32)

const mainMaterial = new THREE.MeshPhysicalMaterial({

    color: '#AC90C9',

    roughness: 0.2,

    metalness: 0.4,

    clearcoat: 1,

    clearcoatRoughness: 0.1

})

const pinkMaterial = new THREE.MeshStandardMaterial({

    color: '#E1849C',

    roughness: 0.5,

    metalness: 0.2

})

const yellowMaterial = new THREE.MeshPhongMaterial({

    color: '#FAFA49',

    shininess: 100

})

const mainObject = new THREE.Mesh(mainGeometry, mainMaterial)

mainObject.position.set(0, 0, 0)

scene.add(mainObject)

const sphere = new THREE.Mesh(sphereGeometry, pinkMaterial)

sphere.position.set(-2.5, 1, -1)

scene.add(sphere)

const cone = new THREE.Mesh(coneGeometry, yellowMaterial)

cone.position.set(2.5, -1, -2)

scene.add(cone)

const ambientLight = new THREE.AmbientLight('#ffffff', 0.4)

scene.add(ambientLight)

const directionalLight = new THREE.DirectionalLight('#FAFA49', 2)

directionalLight.position.set(4, 5, 3)

scene.add(directionalLight)

const pointLight = new THREE.PointLight('#E1849C', 4, 20)

pointLight.position.set(-3, 2, 3)

scene.add(pointLight)

const spotLight = new THREE.SpotLight('#AC90C9', 5)

spotLight.position.set(0, 5, 5)

spotLight.angle = 0.3

spotLight.penumbra = 0.5

spotLight.decay = 2

spotLight.distance = 30

scene.add(spotLight)

const directionalHelper =
    new THREE.DirectionalLightHelper(directionalLight, 0.5)

scene.add(directionalHelper)


const particlesGeometry = new THREE.BufferGeometry()

const particlesCount = 500

const positions = new Float32Array(particlesCount * 3)

for(let i = 0; i < particlesCount * 3; i++){

    positions[i] = (Math.random() - 0.5) * 15
}

particlesGeometry.setAttribute(
    'position',
    new THREE.BufferAttribute(positions, 3)
)

const particlesMaterial = new THREE.PointsMaterial({

    color: '#ffffff',

    size: 0.03

})

const particles = new THREE.Points(
    particlesGeometry,
    particlesMaterial
)

scene.add(particles)

function animate(){

    requestAnimationFrame(animate)

    mainObject.rotation.y += 0.004

    mainObject.rotation.x += 0.002

    sphere.rotation.y += 0.006

    cone.rotation.x += 0.005

    particles.rotation.y += 0.0008

    renderer.render(scene, camera)
}

animate()

window.addEventListener('resize', () => {

    camera.aspect = window.innerWidth / window.innerHeight

    camera.updateProjectionMatrix()

    renderer.setSize(window.innerWidth, window.innerHeight)

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

gsap.registerPlugin(ScrollTrigger)

gsap.utils.toArray('.portfolio-card').forEach((card, index) => {
    gsap.to(card, {
        opacity: 1,
        y: 0,
        duration: 1.2,
        delay: index * 0.15,
        ease: 'power3.out',
        scrollTrigger: {
            trigger: card,
            start: 'top 85%'
        }
    })
})
