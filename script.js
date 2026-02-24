const GRAVITY = 0.5
const JUMP_FORCE = -12
const MOVE_SPEED = 2.5
const ENEMY_SPEED = 1

let cameraX = 0;

const screenWidth = 800;
let worldWidth = 2000;
let playerRange = 2000;

const spacing = 150;   // distance between blocks
const speed = 0.7;

////////////////////////////////////////////

// Game State
let gameState = {
    score: 0,
    level: 1,
    lives: 3,
    gameRunning: true,
    keys: {}
}

// Player object
let player = {
    element: document.getElementById('mario'),
    x: 50,
    y: 340,
    width: 20,
    height: 20,
    velocityX: 0,
    velocityY: 0,
    grounded: false,
    big: false,
    bigTimer:0
}

let world = {
    element: document.getElementById('world'),
    x: 0,
    y: 0
}

// Game objects Array

let gameObjects = {
    platforms: [],
    enemies: [],
    coins: [],
    surpriseBlocks: [],
    pipes: []
}

// Levels
const levels = [
    //level 1
    {
        platforms: [
            { x: 0, y: 360, width: 450, height: 40, type: 'ground'},
            { x: 550, y: 360, width: 550, height: 40, type: 'ground'},
            { x: 1200, y: 360, width: 550, height: 40, type: 'ground'},
            { x: 1950, y: 360, width: 60, height: 40, type: 'ground'},
            { x: 200, y: 280, width: 80, height: 20, type: 'floating'},
            { x: 300, y: 230, width: 80, height: 20, type: 'floating'},
            { x: 850, y: 282, width: 80, height: 20, type: 'floating'},
            { x: 1815, y: 282, width: 80, height: 20, type: 'floating'},
            { x: 1300, y: 190, width: 80, height: 20, type: 'floating'},
            { x: 1450, y: 250, width: 150, height: 20, type: 'floating'}
        ],
        enemies: [
            { x: 250, y: 344, type: 'brown'},
            { x: 700, y: 344, type: 'brown'},
            { x: 1400, y: 344, type: 'brown'},
            { x: 1500, y: 230, type: 'brown'}
        ],
        coins: [
            { x: 230, y: 258},
            { x: 330, y: 208},
            { x: 490, y: 310},
            { x: 410, y: 100},
            { x: 910, y: 260},
            { x: 880, y: 260},
            { x: 850, y: 260},
            { x: 1330, y: 150},
            { x: 1330, y: 100},
            { x: 1330, y: 50},
            { x: 1550, y: 228},
            
        ],
        surpriseBlocks: [
            { x: 880, y: 200, type: 'mushroom'}
        ],
        pipes: [
            { x: 1950, y: 310, width: 50, height: 50, type: 'level'},
            { x: 1000, y: 335, width: 100, height: 25, type: 'wall1'},
            { x: 1030, y: 310, width: 70, height: 25, type: 'wall1'},
            { x: 1065, y: 285, width: 35, height: 25, type: 'wall1'}
        ]
    },
    // level 2
    {
        platforms: [
            { x: 0, y: 360, width: 1200, height: 40, type: 'blue'},
            { x: 0, y: 0, width: 1200, height: 40, type: 'blue'},
            { x: 1450, y: 360, width: 1550, height: 40, type: 'blue'},
            { x: 1450, y: 0, width: 1200, height: 40, type: 'blue'},
            { x: 300, y:  225, width: 350, height: 35, type: 'blue'},
            { x: 650, y:  0, width: 50, height: 260, type: 'blue'},
            { x: 300, y:  150, width: 300, height: 35, type: 'blue'},
            { x: 1248, y:  0, width: 150, height: 20, type: 'floatingFloor'},
            { x: 1248, y:  200, width: 150, height: 20, type: 'floatingFloor'},
            { x: 1248, y:  400, width: 150, height: 20, type: 'floatingFloor'},
            { x: 1500, y:  150, width: 300, height: 35, type: 'blue'},
            { x: 2250, y:  100, width: 50, height: 100, type: 'blue'},
            { x: 2250, y:  170, width: 300, height: 40, type: 'blue'},
            { x: 900, y:  170, width: 200, height: 40, type: 'blue'},
        ],
        enemies: [
            { x: 350, y: 344, type: 'purple'},
            { x: 430, y: 130, type: 'purple'},
            { x: 1000, y: 150, type: 'purple'},
            { x: 1980, y: 344, type: 'purple'},
            { x: 2100, y: 344, type: 'purple'},
            { x: 1500, y: 130, type: 'purple'},
            { x: 2600, y: 344, type: 'purple'}
        ],
        coins: [
            { x: 170, y: 280},
            { x: 300, y: 203},
            { x: 325, y: 203},
            { x: 350, y: 203},
            { x: 375, y: 203},
            { x: 400, y: 203},
            { x: 425, y: 203},
            { x: 450, y: 203},
            { x: 475, y: 203},
            { x: 500, y: 203},
            { x: 525, y: 203},
            { x: 550, y: 203},
            { x: 575, y: 203},
            { x: 600, y: 203},
            { x: 625, y: 203},
            ///////////Upper////////
            { x: 300, y: 128},
            { x: 325, y: 128},
            { x: 350, y: 128},
            { x: 375, y: 128},
            { x: 400, y: 128},
            { x: 425, y: 128},
            { x: 450, y: 128},
            { x: 475, y: 128},
            { x: 500, y: 128},
            { x: 525, y: 128},
            { x: 550, y: 128},
            { x: 575, y: 128},
            ///////////Stars////////
            { x: 990, y: 145},
            { x: 960, y: 123},
            { x: 1020, y: 123},
            { x: 930, y: 101},
            { x: 1050, y: 101},
            { x: 960, y: 79},
            { x: 1020, y: 79},
            { x: 990, y: 57},
            ///////////Second Upper////////
            { x: 1500, y: 90},
            { x: 1530, y: 90},
            { x: 1560, y: 90},
            { x: 1590, y: 90},
            { x: 1620, y: 90},
            { x: 1650, y: 90},
            { x: 1680, y: 90},
            { x: 1710, y: 90},
            { x: 1740, y: 90},
            { x: 1770, y: 90},
            ///////////Third Upper////////
            { x: 2035, y: 45},
            { x: 2000, y: 45},
            { x: 2070, y: 45},
            /////////Second Star & Third
            { x: 2500, y: 145},
            { x: 2530, y: 123},
            { x: 2470, y: 123},
            { x: 2560, y: 101},
            { x: 2440, y: 101},
            { x: 2530, y: 79},
            { x: 2470, y: 79},
            { x: 2500, y: 57},
            ////////////////////////////
            { x: 2360, y: 145},
            { x: 2390, y: 123},
            { x: 2330, y: 123},
            { x: 2420, y: 101},
            { x: 2310, y: 101},
            { x: 2390, y: 79},
            { x: 2330, y: 79},
            { x: 2360, y: 57}

        ],
        surpriseBlocks: [
            { x: 765, y: 150, type: 'coin'},
        ],
        pipes: [
            { x: 750, y: 310, width: 50, height: 50, type: 'level1'},
            { x: 850, y:  100, width: 50, height: 110, type: 'wall'},
            { x: 1100, y:  100, width: 50, height: 110, type: 'wall'},
            { x: 1900, y:  240, width: 50, height: 150, type: 'wall'},
            { x: 2025, y:  190, width: 50, height: 200, type: 'wall'},
            { x: 2150, y:  240, width: 50, height: 150, type: 'wall'},
            { x: 2900, y:  260, width: 100, height: 100, type: 'level'},
        ]
    }
]

function initGame() {
    loadLevel(gameState.level -1)
        // loadLevel(1)
    gameLoop()
}

function loadLevel(levelIndex) {
    if (levelIndex >= levels.length) {
        showGameOver(true)
        return
    }

    // Clearing Existing Obejcts
    clearLevel()
    
    const level = levels[levelIndex]

    const gameArea = document.getElementById('world')
    let background = document.getElementById('game-area')

    if (levelIndex === 1){
        background.classList.add('area')
    } else {
        background.classList.remove('area')
    }

    // Reset Player
    player.x = 50
    player.y = 340
    player.velocityX = 0
    player.velocityY = 0
    if (player.big === true) {
        player.big = true
        player.bigTimer = 600
        player.element.classList.add('big')
        player.width = 30
        player.height = 30
    } else {
        player.big = false
        player.bigTimer = 0
        player.element.className = ''
    }
    
    updateElementPosition(player.element, player.x, player.y)

    level.platforms.forEach((platfromData, index) => {
            const platform = createElement('div', `platform ${platfromData.type}`, {
                left: platfromData.x + 'px',
                top: platfromData.y + 'px',
                width: platfromData.width + 'px',
                height: platfromData.height + 'px'
            })
            gameArea.appendChild(platform)
            gameObjects.platforms.push({
                element: platform,
                ...platfromData,
                id: 'platfrom-' + index
            })
        })

    // Create Enemies
    level.enemies.forEach((enemyData, index) => {
        const enemy = createElement('div', `enemy ${enemyData.type}`, {
            left: enemyData.x + 'px',
            top: enemyData.y + 'px'
        })
        gameArea.appendChild(enemy)
        gameObjects.enemies.push({
            element: enemy,
            x: enemyData.x,
            y: enemyData.y,
            width: 20,
            height: 20,
            direction: -1,
            speed: ENEMY_SPEED,
            id: 'enemy-' + index,
            alive: true
        })
    })

    // Create Coins
    level.coins.forEach((coinData, index) => {
        const coin = createElement('div', 'coin', {
            left: coinData.x + 'px',
            top: coinData.y + 'px',
        })
        gameArea.appendChild(coin)
        gameObjects.coins.push({
            element: coin,
            x: coinData.x,
            y: coinData.y,
            width: 20,
            height: 20,
            collected: false,
            id: 'coin-' + index
        })
    })

    // Create Surprise Block
    level.surpriseBlocks.forEach((blockData, index) => {
        const block = createElement('div', 'surprise-block', {
            left: blockData.x + 'px',
            top: blockData.y + 'px'
        })
        gameArea.appendChild(block)
        gameObjects.surpriseBlocks.push({
            element: block,
            x: blockData.x,
            y: blockData.y,
            width: 20,
            height: 20,
            type: blockData.type,
            hit: false,
            id: 'block-' + index
        })
    })

    // Create Pipes
    level.pipes.forEach((pipeData, index) => {
        const pipe = createElement('div', `pipe ${pipeData.type}`, {
            left: pipeData.x + 'px',
            top: pipeData.y + 'px',
            width: pipeData.width + 'px',
            height: pipeData.height + 'px'
        })

        // const pipeTopLeft = createElement('div', 'pipe-top')
        // const pipeTopRight = createElement('div', 'pipe-top-right')
        // const pipeBottomLeft = createElement('div', 'pipe-bottom')
        // const pipeBottomRight = createElement('div', 'pipe-bottom-right')

        // pipe.append(pipeTopLeft, pipeTopRight, pipeBottomLeft, pipeBottomRight)

        gameArea.appendChild(pipe)
        gameObjects.pipes.push({
            element: pipe,
            x: pipeData.x,
            y: pipeData.y,
            width: pipeData.width,
            height: pipeData.height,
            type: pipeData.type,
            id: 'pipe-' + index
        })
    })
    // console.log(level)
    if (levelIndex === 1){
        updateBlocks()
        worldWidth = 3000
        playerRange = 3000
    }

}

function updateElementPosition(element, x, y) {
    element.style.left = x + 'px'
    element.style.top = y + 'px'
}

function createElement(type, className, styles = {}) {
    const element = document.createElement(type)
    element.className = className
    Object.assign(element.style, styles)
    return element
}

function showGameOver(won) {
    gameState.gameRunning = false
    document.getElementById('game-over-title').textContent = won ? 'Congratulation! You won!' : 'Game Over!'
    document.getElementById('final-score').textContent = gameState.score
    document.getElementById('game-over').style.display = 'block'
}

function clearLevel() {
    const gameArea = document.getElementById('game-area')
    Object.values(gameObjects).flat().forEach(obj => {
        if (obj.element && obj.element.parentNode) {
            obj.element.remove()
        }
    })

    gameObjects = {
        platforms: [],
        enemies: [],
        coins: [],
        surpriseBlocks: [],
        pipes:[]
    }
}

// Input Handling
document.addEventListener('keydown', (e) => {
    gameState.keys[e.code] = true

    if (e.code === 'Space') {
        e.preventDefault()
    }
})

document.addEventListener('keyup', (e) => {
    gameState.keys[e.code] = false

})

// Game Loop
function gameLoop() {
    if (!gameState.gameRunning) return

    update()
    requestAnimationFrame(gameLoop)
}

function update() {

    // player.element.classList.add('left')

    // Handel Left & Right
    if (gameState.keys['ArrowLeft'] || gameState.keys['KeyA']) {
        player.velocityX = -MOVE_SPEED
        player.element.classList.add('left')
        player.element.classList.remove('right')
        // console.log(player.element)
    } else if (gameState.keys['ArrowRight'] || gameState.keys['KeyD']) {
        player.velocityX = MOVE_SPEED
        player.element.classList.add('right')
        player.element.classList.remove('left')
    } else {
        player.velocityX *= 0.8
    }

    // Handel Jumping
    if (gameState.keys['Space'] && player.grounded) {
        player.velocityY = JUMP_FORCE
        player.grounded = false
    }

    // Apply Gravity
    if (!player.grounded) {
        player.velocityY += GRAVITY
    }

    // Update Player Position
    player.x += player.velocityX
    player.y += player.velocityY

    // Platform Collision
    player.grounded = false
    for (let platform of gameObjects.platforms) {

        if (checkCollision(player, platform)) {

            // Calculate overlap distances
            let overlapX = (player.x + player.width / 2) - (platform.x + platform.width / 2);
            let overlapY = (player.y + player.height / 2) - (platform.y + platform.height / 2);

            let halfWidths = (player.width + platform.width) / 2;
            let halfHeights = (player.height + platform.height) / 2;

            let collisionX = halfWidths - Math.abs(overlapX);
            let collisionY = halfHeights - Math.abs(overlapY);

            // If collision is horizontal
            if (collisionX < collisionY) {

                if (overlapX > 0) {
                    // Player hit platform from the right
                    player.x = platform.x + platform.width;
                } else {
                    // Player hit platform from the left
                    player.x = platform.x - player.width;
                }

                player.velocityX = 0; // stop horizontal movement
            }
            // If collision is vertical
            else {

                if (overlapY > 0) {
                    // Player hit platform from below
                    player.y = platform.y + platform.height;
                    player.velocityY = 0;
                } else {
                    // Player landed on top
                    player.y = platform.y - player.height;
                    player.velocityY = 0;
                    player.grounded = true;
                }
            }
        }
    }

    if (player.x <= 0 ) player.x = 0
    if (player.x >= playerRange-20 ) player.x = playerRange-20

    // CAMERA FOLLOW
    cameraX = player.x - screenWidth/2;
    
    // Clamp camera inside world
    if(cameraX < 0) cameraX = 0;
    if(cameraX > worldWidth - screenWidth)
        cameraX = worldWidth - screenWidth

    // Move world opposite to camera
    world.x = -cameraX

    updateElementPosition(player.element, player.x, player.y)
    updateElementPosition(world.element, world.x, world.y)

            // Pipe Collision
    for (let pipe of gameObjects.pipes) {

        if (checkCollision(player, pipe)) {

            // Get centers
            let playerCenterX = player.x + player.width / 2;
            let playerCenterY = player.y + player.height / 2;
            let pipeCenterX = pipe.x + pipe.width / 2;
            let pipeCenterY = pipe.y + pipe.height / 2;

            // Calculate overlap
            let overlapX = playerCenterX - pipeCenterX;
            let overlapY = playerCenterY - pipeCenterY;

            let halfWidths = (player.width + pipe.width) / 2;
            let halfHeights = (player.height + pipe.height) / 2;

            let collisionX = halfWidths - Math.abs(overlapX);
            let collisionY = halfHeights - Math.abs(overlapY);

            // Determine collision direction
            if (collisionX < collisionY) {
                // Horizontal collision (Wall)

                if (overlapX > 0) {
                    // Hit from right
                    player.x = pipe.x + pipe.width;
                } else {
                    // Hit from left
                    player.x = pipe.x - player.width;
                }

                player.velocityX = 0;
            } 
            else {
                // Vertical collision (Top or Bottom)

                if (overlapY > 0) {
                    // Hit from below
                    player.y = pipe.y + pipe.height;
                    player.velocityY = 0;
                } else {
                    // Landed on top
                    player.y = pipe.y - player.height;
                    player.velocityY = 0;
                    player.grounded = true;
                }
            }
        }
    }


    // Enemy movement and Collision
    for (let enemy of gameObjects.enemies) {
        if (!enemy.alive) continue;

        // === MOVE ===
        enemy.x += enemy.speed * enemy.direction;

        // === WORLD BOUNDARIES ===
        if (enemy.x <= 0) {
            enemy.x = 0;
            enemy.direction = 1;
        }

        if (enemy.x + enemy.width >= worldWidth) {
            enemy.x = worldWidth - enemy.width;
            enemy.direction = -1;
        }

        // === SIDE COLLISION WITH PLATFORMS (WALLS) ===
        for (let platform of gameObjects.pipes) {

            let horizontalCollision =
                enemy.x < platform.x + platform.width &&
                enemy.x + enemy.width > platform.x &&
                enemy.y < platform.y + platform.height &&
                enemy.y + enemy.height > platform.y;
            if (horizontalCollision) {
                if (enemy.direction === 1) {
                    enemy.x = platform.x - enemy.width;
                    enemy.direction = -1;
                } else {
                    enemy.x = platform.x + platform.width;
                    enemy.direction = 1;
                }
            }
        }

        // === EDGE DETECTION (CHECK GROUND AHEAD) ===
        let frontX = enemy.direction === 1
            ? enemy.x + enemy.width + 1
            : enemy.x - 1;

        let footY = enemy.y + enemy.height + 1;

        let groundAhead = false;

        for (let platform of gameObjects.platforms) {
            if (
                frontX >= platform.x &&
                frontX <= platform.x + platform.width &&
                footY >= platform.y &&
                footY <= platform.y + platform.height
            ) {
                groundAhead = true;
                break;
            }
        }

        if (!groundAhead) {
            enemy.direction *= -1;
        }

        // === UPDATE POSITION ===
        updateElementPosition(enemy.element, enemy.x, enemy.y);

        // === PLAYER COLLISION ===
        if (checkCollision(player, enemy)) {

            // Player stomp
            if (player.velocityY > 0 &&
                player.y + player.height <= enemy.y + 10) {

                enemy.alive = false;
                enemy.element.remove();

                player.velocityY = JUMP_FORCE * 0.7;
                gameState.score += 100;

            } else {
                // Player hit
                if (player.big) {
                    player.big = false;
                    player.bigTimer = 0;
                    player.element.classList.remove('big');
                    player.width = 20;
                    player.height = 20;

                    enemy.direction *= -1;

                } else if (player.grounded) {
                    enemy.direction *= -1;
                    loseLife();
                }
            }
        }
    }


    // Coin Collection
    for (let coin of gameObjects.coins) {
        if (!coin.collected && checkCollision(player, coin)) {
            coin.collected = true
            coin.element.remove()
            gameState.score += 50
        }
    }

    // Surprise Block
    for (let block of gameObjects.surpriseBlocks) {
        if (!block.hit && checkCollision(player, block) && player.velocityY < 0) {
            block.hit =  true
            block.element.classList.add('hit')
            spawnItemOnBox(block, block.type)

            if (block.type === 'mushroom') {
                player.big = true
                player.bigTimer = 600
                player.element.classList.add('big')
                player.width = 30
                player.height = 30
                gameState.score += 50
            } else if (block.type === 'coin') {
                gameState.score += 50
            }
        }
    }

    // Pipe Interaction to Next Level
    for (let pipe of gameObjects.pipes) {
        if(pipe.type === 'level'){
            if (player.grounded && 
            player.x + player.width > pipe.x &&
            player.x < pipe.x + pipe.width &&
            Math.abs(player.y + player.height - pipe.y) < 5 &&
            gameState.keys['ArrowDown']) {
                nextLevel()
            }
        }
    }

    // Fall death
    if (player.y > 400) {
        loseLife()
    }

    updateElementPosition(player.element, player.x, player.y)

    document.getElementById('score').textContent = gameState.score
    document.getElementById('level').textContent = gameState.level
    document.getElementById('lives').textContent = gameState.lives

    // if (gameState.level === 1 ){
    //     const gameArea = document.getElementById('world')
    //     const item = document.createElement('div')
    //     item.classList.add('floatfloor')
    //     item.style.left = 1248 + 'px'
    //     item.style.top = 380 + 'px'
    //     gameArea.appendChild(item)

    //     const itemObj = {
    //         x: 1248,
    //         y: 380,
    //         width: 150,
    //         height: 20,
    //         element: item,
    //         frames: 0
    //     }

    //     function floatUp() {
    //         itemObj.y -= 1
    //         item.style.top = itemObj.y + 'px'
    //         itemObj.frames++

    //         if (itemObj.frames < 370) {
    //             requestAnimationFrame(floatUp)
    //         } else {
    //             item.remove()
    //         }
    //     }
    //     floatUp()
    // }

}

function checkCollision(element1, element2) {
    return element1.x < element2.x + element2.width &&
            element1.x + element1.width > element2.x &&
            element1.y < element2.y + element2.height &&
            element1.y + element1.height > element2.y
}

function spawnItemOnBox(block, type) {
    let value1 = 0
    const gameArea = document.getElementById('game-area')
    const item = document.createElement('div')
    item.classList.add(type)
    if (type === 'mushroom') {
        value1 = 0
    } else if (type === 'coin') {
        value1 = 364
    }
    item.style.left = block.x-value1 + 'px'
    item.style.top = (block.y - 20) + 'px'
    gameArea.appendChild(item)
    const itemObj = {
        x: block.x,
        y: block.y - 20,
        width: 20,
        height: 20,
        element: item,
        velocityY: 0,
        frames: 0
    }

    if (type === 'mushroom') {

        function fall () {
            itemObj.velocityY += GRAVITY
            itemObj.y += itemObj.velocityY

            let onPlatfrom = false
            for (let platform of gameObjects.platforms) {
                if (
                    itemObj.x < platform.x + platform.width &&
                    itemObj.x + itemObj.width > platform.x &&
                    itemObj.y + itemObj.height >= platform.y &&
                    itemObj.y + itemObj.height <= platform.y + 5
                ) {
                    onPlatfrom = true
                    itemObj.y = platform.y - itemObj.height
                    itemObj.velocityY = 0
                    item.remove()
                    break
                }
            }

            item.style.top = itemObj.y + 'px'

            if (!onPlatfrom) {
                requestAnimationFrame(fall)
            }
        }

        fall()

    } else if (type === 'coin') {

        function floatUp() {
            itemObj.y -= 1
            item.style.top = itemObj.y + 'px'
            itemObj.frames++

            if (itemObj.frames < 80) {
                requestAnimationFrame(floatUp)
            } else {
                item.remove()
            }
        }
        floatUp()
    }
}

function loseLife() {
    gameState.lives--
    if (gameState.lives <= 0) {
        showGameOver(false)
    } else {
        player.x = 50
        player.y = 340
        player.velocityX = 0
        player.velocityY = 0
        player.big = false
        player.bigTimer = 0
        player.element.classList.remove('big')
        player.width = 20
        player.height = 20
    }
}

function nextLevel() {
    gameState.level++
    if (gameState.level > levels.length) {
        showGameOver(true)
    } else {
        player.element.classList.remove('big')
        player.width = 20
        player.height = 20
        loadLevel(gameState.level - 1)
    }
}

function updateBlocks() {
    for (let f of gameObjects.platforms) {
        
        if (f.type === 'floatingFloor') {
            // move upward
            f.y -= speed;

            // if block goes above screen
            if (f.y < -50) {

                // find lowest block
                let lowestY = f.y;

                for (let b of gameObjects.platforms) {
                    if (b.type === 'floatingFloor') {
                    if (b.y > lowestY) {
                        lowestY = b.y;
                        }
                    }  
                }
                // place this block below lowest block
                f.y = lowestY + spacing;
            }
            updateElementPosition(f.element, f.x, f.y)
        }
    }
    requestAnimationFrame(updateBlocks);
}

function restartGame() {
    gameState = {
    score: 0,
    level: 1,
    lives: 3,
    gameRunning: true,
    keys: {}
    }

    player.big = false
    player.bigTimer = 0
    player.element.classList.remove('big')
    player.width = 20
    player.height = 20

    document.getElementById('game-over').style.display = 'none'
    initGame()
}

document.getElementById('restart-button').addEventListener('click', restartGame)

initGame()
////////////////////////////////////////////