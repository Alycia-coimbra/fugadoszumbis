import * as THREE from 'three';

// 1. Configuração da Cena, Câmera e Renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Criar menu de entrada
const startMenu = document.createElement('div');
startMenu.id = 'startMenu';
startMenu.style.position = 'absolute';
startMenu.style.top = '0';
startMenu.style.left = '0';
startMenu.style.width = '100%';
startMenu.style.height = '100%';
startMenu.style.backgroundColor = 'rgba(136, 136, 136, 0.8)';
startMenu.style.display = 'flex';
startMenu.style.flexDirection = 'column';
startMenu.style.justifyContent = 'center';
startMenu.style.alignItems = 'center';
startMenu.style.zIndex = '9999';

const title = document.createElement('h1');
title.textContent = 'Fuja dos zumbis';
title.style.color = '#333';
title.style.marginBottom = '20px';

const playButton = document.createElement('button');
playButton.textContent = 'Play';
playButton.style.padding = '15px 30px';
playButton.style.fontSize = '20px';
playButton.style.cursor = 'pointer';

startMenu.appendChild(title);
startMenu.appendChild(playButton);
document.body.appendChild(startMenu);

// Adicionar música de fundo
const backgroundMusic = document.createElement('audio');
backgroundMusic.src = 'assets/musica.mp3'; // Substitua pelo caminho do seu arquivo de áudio
backgroundMusic.loop = true; // Toca em loop
backgroundMusic.volume = 0.5; // Volume (0.0 a 1.0)
document.body.appendChild(backgroundMusic);
backgroundMusic.play().catch(error => console.log('Erro ao reproduzir música:', error));

// Cor de fundo da cena (céu cinza)
scene.background = new THREE.Color(0xA9A9A9); // Cinza para simular um dia nublado

// 2. Adicionar Iluminação
const ambientLight = new THREE.AmbientLight(0x404040); // Luz ambiente suave
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight(0xffffff, 0.6); // Luz direcional reduzida
directionalLight.position.set(0, 10, 5); // Posição da luz
scene.add(directionalLight);

// 3. Criar o Terreno (Chão de neve)
const planeGeometry = new THREE.PlaneGeometry(50, 1000); // Largura, Profundidade
const planeMaterial = new THREE.MeshLambertMaterial({ color: 0xF0F0F0 }); // Neve leve
const plane = new THREE.Mesh(planeGeometry, planeMaterial);
plane.rotation.x = -Math.PI / 2; // Gira o plano para ficar horizontal
plane.position.y = -0.5; // Ajusta a posição para ficar ligeiramente abaixo do centro
scene.add(plane);

// 4. Criar o Jogador (Boneco no estilo Minecraft com cabelo)
function createPlayer() {
    const playerGroup = new THREE.Group(); // Agrupar corpo, cabeça, braços, pernas e cabelo

    // Corpo (cubo retangular)
    const bodyGeometry = new THREE.BoxGeometry(0.8, 1.2, 0.4); // Largura, Altura, Profundidade
    const bodyMaterial = new THREE.MeshLambertMaterial({ color: 0x1E90FF }); // Azul (roupa)
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.position.y = 0.6; // Centro do corpo
    playerGroup.add(body);

    // Cabeça (cubo)
    const headGeometry = new THREE.BoxGeometry(0.4, 0.4, 0.5); // Tamanho menor para a cabeça
    const headMaterial = new THREE.MeshLambertMaterial({ color: 0xFFE4C4 }); // Bege (pele)
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.45; // Cabeça acima do corpo
    playerGroup.add(head);

    // Cabelo (cubo menor na parte superior da cabeça)
    const hairGeometry = new THREE.BoxGeometry(0.5, 0.4, 0.5); // Largura, Altura, Profundidade
    const hairMaterial = new THREE.MeshLambertMaterial({ color: 0x000000 }); //  cabelo preto
    const hair = new THREE.Mesh(hairGeometry, hairMaterial);
    hair.position.y = 1.60; // Acima da cabeça
    playerGroup.add(hair);

    // Braços (cubos menores)
    const armGeometry = new THREE.BoxGeometry(0.3, 0.8, 0.3); // Largura, Altura, Profundidade
    const armMaterial = new THREE.MeshLambertMaterial({ color: 0xFFE4C4 }); // Mesma cor da pele
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.55, 0.6, 0); // Lado esquerdo do corpo
    playerGroup.add(leftArm);
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(0.55, 0.6, 0); // Lado direito do corpo
    playerGroup.add(rightArm);

    // Pernas (cubos menores)
    const legGeometry = new THREE.BoxGeometry(0.3, 0.8, 0.3); // Largura, Altura, Profundidade
    const legMaterial = new THREE.MeshLambertMaterial({ color: 0x1E90FF }); // Mesma cor do corpo
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.25, -0.4, 0); // Lado esquerdo, abaixo do corpo
    playerGroup.add(leftLeg);
    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.25, -0.4, 0); // Lado direito, abaixo do corpo
    playerGroup.add(rightLeg);

    return playerGroup;
}

const player = createPlayer();
player.position.set(0, 0.5, 0); // Posição inicial do jogador (no centro do "caminho")
scene.add(player);

// 5. Posicionar a Câmera
camera.position.set(0, 5, 10); // Posição inicial da câmera (atrás e acima do jogador)
camera.lookAt(player.position); // Faz a câmera olhar para o jogador

// 6. Efeito de Neve
const snowGeometry = new THREE.BufferGeometry();
const snowCount = 700; // Número de flocos de neve
const positions = new Float32Array(snowCount * 3); // x, y, z para cada floco
for (let i = 0; i < snowCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 25;     // x aleatório dentro da largura da pista
    positions[i + 1] = Math.random() * 20 + 5;     // y acima do jogador (5 a 25)
    positions[i + 2] = player.position.z - 10 + (Math.random() - 0.5) * 20; // z próximo ao jogador
}
snowGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const snowMaterial = new THREE.PointsMaterial({
    color: 0xFFFFFF, // Branco para flocos de neve
    size: 0.2,
    transparent: true,
    opacity: 0.6
});
const snow = new THREE.Points(snowGeometry, snowMaterial);
scene.add(snow);

// Variáveis para controle do jogo
let gameSpeed = 0.5; // Velocidade de avanço do jogo
let playerSpeed = 0.2; // Velocidade de movimento lateral e longitudinal do jogador
let moveLeft = false;
let moveRight = false;
let moveForward = false;
let moveBackward = false;

// 7. Obstáculos Dinâmicos (Zumbis no estilo Minecraft)
const obstacles = [];

// Função para criar um zumbi (cubo para corpo + cubo para cabeça + braços e pernas)
function createZombie() {
    const zombieGroup = new THREE.Group(); // Agrupar corpo, cabeça, braços e pernas

    // Corpo (cubo retangular com camisa e calças)
    const bodyGeometry = new THREE.BoxGeometry(0.8, 1.2, 0.4); // Largura, Altura, Profundidade
    const shirtMaterial = new THREE.MeshLambertMaterial({ color: 0x87CEFA }); // Azul claro (camisa)
    const pantsMaterial = new THREE.MeshLambertMaterial({ color: 0x6A5ACD }); // Azul escuro (calças)
    const body = new THREE.Mesh(bodyGeometry, shirtMaterial); // Usa a camisa como material principal
    body.position.y = 0.6; // Centro do corpo
    zombieGroup.add(body);

    // Cabeça (cubo verde-oliva)
    const headGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5); // Tamanho menor para a cabeça
    const headMaterial = new THREE.MeshLambertMaterial({ color: 0x6B8E23 }); // Verde-oliva (pele zumbi)
    const head = new THREE.Mesh(headGeometry, headMaterial);
    head.position.y = 1.45; // Cabeça acima do corpo
    zombieGroup.add(head);

    // Braços (cubos menores, esticados para frente com ângulo)
    const armGeometry = new THREE.BoxGeometry(0.3, 0.8, 0.3); // Largura, Altura, Profundidade
    const armMaterial = new THREE.MeshLambertMaterial({ color: 0x6B8E23 }); // Verde-oliva
    const leftArm = new THREE.Mesh(armGeometry, armMaterial);
    leftArm.position.set(-0.55, 0.6, 0.35); // Lado esquerdo, deslocado para frente
    leftArm.rotation.z = -Math.PI / 4; // 45 graus para baixo (ajuste para frente e baixo)
    leftArm.rotation.x = Math.PI / 16; // Leve inclinação para frente
    zombieGroup.add(leftArm);
    const rightArm = new THREE.Mesh(armGeometry, armMaterial);
    rightArm.position.set(0.55, 0.6, 0.35); // Lado direito, deslocado para frente
    rightArm.rotation.z = Math.PI / 4; // 45 graus para baixo (ajuste para frente e baixo)
    rightArm.rotation.x = -Math.PI / 16; // Leve inclinação para frente
    zombieGroup.add(rightArm);

    // Pernas (cubos menores, cor das calças)
    const legGeometry = new THREE.BoxGeometry(0.3, 0.8, 0.3); // Largura, Altura, Profundidade
    const legMaterial = new THREE.MeshLambertMaterial({ color: 0x6A5ACD }); // Azul escuro (calças)
    const leftLeg = new THREE.Mesh(legGeometry, legMaterial);
    leftLeg.position.set(-0.25, -0.4, 0); // Lado esquerdo, abaixo do corpo
    zombieGroup.add(leftLeg);
    const rightLeg = new THREE.Mesh(legGeometry, legMaterial);
    rightLeg.position.set(0.25, -0.4, 0); // Lado direito, abaixo do corpo
    zombieGroup.add(rightLeg);

    return zombieGroup;
}

const obstacleSpawnInterval = 10; // frames entre cada obstáculo
let obstacleSpawnCounter = 0;

// 8. Loop de Animação (Game Loop)
function animate() {
    requestAnimationFrame(animate); // Chama a função novamente no próximo frame

    // Movimento lateral e longitudinal do jogador com colisão nas paredes e limites
    const pistaLimiteX = 25 / 2 - 0.5; // metade da largura do plano menos metade do jogador
    const pistaLimiteFrente = 1000 / 2 - 0.5; // metade do comprimento do plano menos metade do jogador
    const pistaLimiteTras = -1000 / 2 + 0.5;

    // Movimento lateral
    if (moveLeft && player.position.x > -pistaLimiteX) {
        player.position.x -= playerSpeed;
        if (player.position.x < -pistaLimiteX) player.position.x = -pistaLimiteX;
    }
    if (moveRight && player.position.x < pistaLimiteX) {
        player.position.x += playerSpeed;
        if (player.position.x > pistaLimiteX) player.position.x = pistaLimiteX;
    }

    // Movimento frente/trás
    if (moveForward && player.position.z > pistaLimiteTras) {
        player.position.z -= playerSpeed;
        if (player.position.z < pistaLimiteTras) player.position.z = pistaLimiteTras;
    }
    if (moveBackward && player.position.z < pistaLimiteFrente) {
        player.position.z += playerSpeed;
        if (player.position.z > pistaLimiteFrente) player.position.z = pistaLimiteFrente;
    }

    // Avanço automático dos obstáculos (exemplo de endless runner)
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const obs = obstacles[i];
        obs.position.z += gameSpeed;

        // Checar colisão simples (AABB)
       // Checar colisão simples (AABB)
if (
    Math.abs(obs.position.x - player.position.x) < 1 &&
    Math.abs(obs.position.z - player.position.z) < 1
) {
    showGameOverMessage(); // mostra mensagem personalizada
    setTimeout(() => {
        window.location.reload();
    }, 2000); // reinicia em 2 segundos
    return;
}

function showGameOverMessage() {
    const message = document.createElement('div');
    message.textContent = 'Game Over, você foi pego por um zumbi!';
    message.style.position = 'absolute';
    message.style.top = '40%';
    message.style.left = '50%';
    message.style.transform = 'translate(-50%, -50%)';
    message.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
    message.style.color = '#fff';
    message.style.padding = '20px';
    message.style.fontSize = '24px';
    message.style.borderRadius = '10px';
    message.style.zIndex = '9999';
    document.body.appendChild(message);
}


       // Rotação dos zumbis para olhar na direção do jogador
const dx = player.position.x - obs.position.x;
const dz = player.position.z - obs.position.z;
const angleToPlayer = Math.atan2(dx, dz); // ângulo em relação ao jogador

obs.rotation.y += (angleToPlayer - obs.rotation.y) * 0.1; // suaviza a rotação


        // Remover obstáculos que passaram pelo jogador
        if (obs.position.z > camera.position.z + 5) {
            scene.remove(obs);
            obstacles.splice(i, 1);
        }
    }

    // Gerar novos obstáculos
    obstacleSpawnCounter++;
    if (obstacleSpawnCounter >= obstacleSpawnInterval) {
        obstacleSpawnCounter = 0;
        const obs = createZombie();
        obs.position.set(
            (Math.random() - 0.5) * 24, // dentro da largura da pista
            0, // Base no chão
            player.position.z - 60 // sempre à frente do jogador
        );
        scene.add(obs);
        obstacles.push(obs);
    }

    // Atualizar a neve
    const positions = snow.geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] -= gameSpeed * 0.5; // Flocos caem mais lentamente que a chuva
        if (positions[i + 1] < -5) {
            positions[i] = (Math.random() - 0.5) * 25;     // Novo x
            positions[i + 1] = Math.random() * 20 + 5;     // Novo y acima
            positions[i + 2] = player.position.z - 10 + (Math.random() - 0.5) * 20; // Novo z
        }
    }
    snow.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera); // Renderiza a cena
}

// Laterais da pista (paredes)
const wallThickness = 0.5;
const wallHeight = 2;
const wallLength = 1000;
const wallMaterial = new THREE.MeshLambertMaterial({ color: 0x888888 }); // Cinza claro

// Parede esquerda
const leftWallGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, wallLength);
const leftWall = new THREE.Mesh(leftWallGeometry, wallMaterial);
leftWall.position.set(-25/2, wallHeight/2, 0); // -25/2 = metade da largura do plano
scene.add(leftWall);

// Parede direita
const rightWallGeometry = new THREE.BoxGeometry(wallThickness, wallHeight, wallLength);
const rightWall = new THREE.Mesh(rightWallGeometry, wallMaterial);
rightWall.position.set(25/2, wallHeight/2, 0); // 25/2 = metade da largura do plano
scene.add(rightWall);

// 9. Controles do Teclado
document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowLeft':
        case 'a':
            moveLeft = true;
            break;
        case 'ArrowRight':
        case 'd':
            moveRight = true;
            break;
        case 'ArrowUp':
        case 'w':
            moveForward = true;
            break;
        case 'ArrowDown':
        case 's':
            moveBackward = true;
            break;
    }
});

document.addEventListener('keyup', (event) => {
    switch (event.key) {
        case 'ArrowLeft':
        case 'a':
            moveLeft = false;
            break;
        case 'ArrowRight':
        case 'd':
            moveRight = false;
            break;
        case 'ArrowUp':
        case 'w':
            moveForward = false;
            break;
        case 'ArrowDown':
        case 's':
            moveBackward = false;
            break;
    }
});

playButton.addEventListener('click', () => {
    startMenu.remove(); // Remove o menu
    backgroundMusic.play(); // Começa a música (se estiver usando música)
    animate(); // Inicia o jogo
});
