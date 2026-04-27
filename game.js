    const canvas = document.getElementById("canvasId");
    const ctx = canvas.getContext("2d");


    const logicRange = (canvas.width / 30) - 1; // escala de el tablero 600*600 ==> 30*30 o de 0 a 19
    const logicScale = 20; // escala a multiplicar el logicRange 

    let isUp = true;
    let isDown = false;
    let isRight = false;
    let isLeft = false;

    const snake = {
        x: Math.floor(logicRange / 2) * logicScale, // centrar la posicion inical de la serpiente
        y: Math.floor(logicRange / 2) * logicScale,
        width:25,
        height:28,
        dx:0, //velocidad inicial
        dy:4 // valor de cuadriculas iniciales
    }

    let snakeBodie = [[snake.x, snake.y + snake.height ],[snake.x, snake.y]] // cuerpo inical de la serpiente

    const apple = {
        x: Math.floor(Math.random() * logicRange * logicScale),
        y: Math.floor(Math.random() * logicRange * logicScale),
        width:18,
        height:18
    }

    document.addEventListener('keyup', (e) => {
            switch(e.key){
                case 'ArrowUp':
                    if(!isUp && snake.dx !== 0 && (isLeft || isRight)){
                    snake.dx = 0;
                    snake.dy = 4 
                    isUp = true;   
                    isDown = false;
                    isLeft = false;
                    isRight = false;
                }
                break;
                case 'ArrowDown': 
                    if(!isDown && snake.dx !== 0 && (isLeft || isRight)){
                        snake.dx = 0; 
                        snake.dy = 4;
                        snake.dy *= -1;
                        isDown = true;
                        isUp = false;
                        isRight = false;
                        isLeft = false;
                    }
                break;
                case 'ArrowLeft':
                    if(!isRight && snake.dy !== 0 && (isDown || isUp)){
                        snake.dy = 0; 
                        snake.dx = 4;
                        isLeft = true;
                    }
                break;
                case 'ArrowRight': 
                    if(!isRight && snake.dy !== 0 && (isDown || isUp)){
                        snake.dy = 0;
                        snake.dx  = 4;
                        snake.dx *= -1;
                        isRight = true;
                        isDown = false;
                        isLeft = false;
                        isUp = false;
                    }
                break;

            }
        
    });



    function draw(){
        ctx.clearRect(0,0,canvas.width, canvas.height)
    
        ctx.fillRect(apple.x, apple.y, apple.width, apple.height);  // dibujar manzana aleatoriamente
        moveSnake();

    }

    function moveSnake(){
        let nuevaX = snakeBodie[snakeBodie.length - 1][0] - snake.dx;  ; // movimiento inical de la
        let nuevaY = snakeBodie[snakeBodie.length - 1][1] - snake.dy;   
        for(let  i = snakeBodie.length - 1; i >= 0; i--){
            ctx.fillRect(snakeBodie[i][0], snakeBodie[i][1], snake.width, snake.height) // dibuja toda la serpiente 
        }
        
        snakeBodie.push([nuevaX, nuevaY]);  // movimiento serpiente
        snakeBodie.shift();

    }



    function update(){
        draw();
        requestAnimationFrame(update)
        
    }

    update();
    checkColisions();


