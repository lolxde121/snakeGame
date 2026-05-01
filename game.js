    const canvas = document.getElementById("canvasId");
    const ctx = canvas.getContext("2d");

    const botonJugar = document.createElement("button");
    botonJugar.innerHTML = "Jugar de Nuevo";
    botonJugar.onclick = function (){ gameAgain()};

    


    const logicRange = (canvas.width / 30) - 1; // escala de el tablero 600*600 ==> 30*30 o de 0 a 19
    const logicScale = 20; // escala a multiplicar el logicRange 

    let isUp = true;
    let isDown = false;
    let isRight = false;
    let isLeft = false;

    let ultimoTiempoRenderizado = 0;
    let velocidadJuego = 150;

    let points = 0;


    const snake = {
        x:  canvas.width / 2, // centrar la posicion inical de la serpiente
        y:  canvas.height / 2,
        width:20,
        height:20,
        dx:0, //velocidad inicial
        dy:20 // valor de cuadriculas iniciales
    }

    let snakeBodie = [[snake.x, snake.y + snake.height ],[snake.x, snake.y]] // cuerpo inical de la serpiente

    const apple = {
        x: Math.floor(Math.random() * logicRange) * logicScale,
        y: Math.floor(Math.random() * logicRange) * logicScale,
        width:20,
        height:20
    }

    document.addEventListener('keyup', (e) => { // presionar teclas mover direcion de serpiente
            switch(e.key){
                case 'ArrowUp':
                    if(!isUp && snake.dx !== 0 && (isLeft || isRight)){ // validacion para orientar la direccion de la serpiente
                    snake.dx = 0;
                    snake.dy = 20 
                    isUp = true;   
                    isDown = false;
                    isLeft = false;
                    isRight = false;
                }
                break;
                case 'ArrowDown': 
                    if(!isDown && snake.dx !== 0 && (isLeft || isRight)){
                        snake.dx = 0; 
                        snake.dy = 20;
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
                        snake.dx = 20;
                        isLeft = true;
                        isDown = false;
                        isRight = false;
                        isUp = false;
                    }
                break;
                case 'ArrowRight': 
                    if(!isRight && snake.dy !== 0 && (isDown || isUp)){
                        snake.dy = 0;
                        snake.dx  = 20;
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
        ctx.lineWidth = 5
        ctx.strokeRect(0,0,canvas.width,canvas.height) // borde de la pantalla
        showApple();
        showPoints();
        moveSnake();
        verificarColision();    

    }

    function moveSnake(){
        let nuevaX = snakeBodie[snakeBodie.length - 1][0] - snake.dx; // movimiento inicial de la serpiente
        let nuevaY = snakeBodie[snakeBodie.length - 1][1] - snake.dy;   
        for(let  i = snakeBodie.length - 1; i >= 0; i--){
            ctx.fillRect(snakeBodie[i][0], snakeBodie[i][1], snake.width, snake.height) // dibuja toda la serpiente 
        }
        
        snakeBodie.push([nuevaX, nuevaY]);  // movimiento serpiente
        snakeBodie.shift();

    }

    function verificarColision(){
        let cabezaX = snakeBodie[snakeBodie.length - 1][0];
        let cabezaY = snakeBodie[snakeBodie.length - 1][1];


        // mensaje de game over si choca con la pared
        if(snakeBodie[snakeBodie.length - 1][0] > canvas.width || 
            snakeBodie[snakeBodie.length - 1][0] < 0 ||
            snakeBodie[snakeBodie.length - 1][1] > canvas.height || 
            snakeBodie[snakeBodie.length - 1][1] < 0){
                ctx.clearRect(0,0,canvas.width, canvas.height)   // borrar para mostrar el mensaje de error
                showGameOverMessage();
                document.getElementById("contenedor").appendChild(botonJugar)
        }
        

        
       
           if(isUp && cabezaX === apple.x && cabezaY === apple.y){ // verifica la serpiente come la manzana para poner una cola mas 
                points++
                apple.x =  Math.floor(Math.random() * logicRange) * logicScale;
                apple.y =  Math.floor(Math.random() * logicRange) * logicScale;
                snakeBodie.unshift([snakeBodie[0][0], snakeBodie[0][1] + snake.height]);
           }else if(isDown && cabezaX === apple.x && cabezaY === apple.y){
                points++
                apple.x =  Math.floor(Math.random() * logicRange) * logicScale;
                apple.y =  Math.floor(Math.random() * logicRange) * logicScale;
                snakeBodie.unshift([snakeBodie[0][0], snakeBodie[0][1] - snake.height]);
           }else if(isRight && cabezaX === apple.x && cabezaY === apple.y){
                points++
                apple.x =  Math.floor(Math.random() * logicRange) * logicScale;
                apple.y =  Math.floor(Math.random() * logicRange) * logicScale;
                snakeBodie.unshift([snakeBodie[0][0] - snake.width, snakeBodie[0][1]]);
           }else if(isLeft && cabezaX === apple.x && cabezaY === apple.y){
                points++
                apple.x =  Math.floor(Math.random() * logicRange) * logicScale,
                apple.y =  Math.floor(Math.random() * logicRange) * logicScale,
                snakeBodie.unshift([snakeBodie[0][0] + snake.width, snakeBodie[0][1]])
           }


           for(let i = 0; i < snakeBodie.length - 1; i++){ // si choca consigo mismo 
            if(cabezaX === snakeBodie[i][0] && cabezaY === snakeBodie[i][1]){
                showGameOverMessage();
            } 
           }
        
            


        





    }

    function showApple(){
        ctx.fillRect(apple.x, apple.y, apple.width, apple.height);  // dibujar manzana aleatoriamente
 

    }

    function showGameOverMessage(){
        ctx.font = '40px Arial'; // Tamaño y familia de fuente
        ctx.fillStyle = 'black';  // Color de relleno
        ctx.textAlign = 'center';

        ctx.fillText('GAME OVER', canvas.width/2, canvas.height / 2);        
    }

    function showPoints(){
        ctx.font = '40px Arial'; // Tamaño y familia de fuente
        ctx.fillStyle = 'black';  // Color de relleno
        ctx.textAlign = 'center';

        ctx.fillText(points.toString(), canvas.width/2 - 100, 40); 
    }

    function gameAgain(){ // funcion para indicar jugar otra vez
        snake.x = canvas.width / 2;
        snake.y = canvas.height / 2;
        snakeBodie = [[snake.x, snake.y + snake.height ],[snake.x, snake.y]]
        points = 0;
        
    }


    function update(tiempoActual){ // mrda ayudada por la ia basicamente hace que en un momento pinte un paso de la serpiente para que requestAnimationFrame no lo pinte miles de veces por segundo
        requestAnimationFrame(update);

        let deltaTime = tiempoActual - ultimoTiempoRenderizado;
        if(deltaTime < velocidadJuego){
            return;
        }

        ultimoTiempoRenderizado = tiempoActual


        draw();
        
    }
    requestAnimationFrame(update)



    update();


