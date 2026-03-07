import { Application, Graphics, Container } from "pixi.js";
import { ShapeManager } from "./managers/ShapeManager";
import { StatsUI } from "./ui/StatsUI";

export class Game {

    shapeManager!: ShapeManager;
    statsUI!: StatsUI;

    border!: Graphics;

    spawnTimer = 0;
    spawnInterval = 1000;

    spawnRate = 1; // shapes per second
    gravity = 800;

    constructor(private app: Application) {}

    // Initialize the game scene with borders, shapes container, UI, and input handlers
    init() {

        const canvasWidth = 360;
        const canvasHeight = 800;

        // Create and position the game border
        this.border = new Graphics()
            .rect(0, 0, canvasWidth, canvasHeight)
            .stroke({ width: 3, color: 0xffffff });

        this.border.x = this.app.screen.width / 2 - canvasWidth / 2;
        this.border.y = this.app.screen.height / 2 - canvasHeight / 2;

        this.app.stage.addChild(this.border);

        // Create container for shapes and initialize manager
        const shapesContainer = new Container();
        this.shapeManager = new ShapeManager(shapesContainer);

        // Create mask to constrain shapes within the border
        const maskRect = new Graphics()
            .rect(this.border.x, this.border.y, canvasWidth, canvasHeight)
            .fill(0xffffff);

        this.app.stage.addChild(maskRect);
        shapesContainer.mask = maskRect;
        this.app.stage.addChild(shapesContainer);

        // Initialize UI for displaying stats
        this.statsUI = new StatsUI(this.border.x + 10, this.border.y + 10);
        this.app.stage.addChild(this.statsUI.shapeText);
        this.app.stage.addChild(this.statsUI.areaText);

        this.setupInput(canvasWidth, canvasHeight);

        this.app.stage.eventMode = "static";
        this.app.stage.hitArea = this.app.screen;

        this.setupControls();

        // Start the game loop
        this.app.ticker.add(this.update.bind(this));
    }

    // Handle mouse input for spawning and deleting shapes
    setupInput(width: number, height: number) {

        this.app.stage.on("pointerdown", (event: any) => {

            const pos = event.global;

            // Check if click is within game bounds
            if (
                pos.x >= this.border.x &&
                pos.x <= this.border.x + width &&
                pos.y >= this.border.y &&
                pos.y <= this.border.y + height
            ) {

                // Delete shape if clicked on it
                for (let i = this.shapeManager.shapes.length - 1; i >= 0; i--) {

                    const s = this.shapeManager.shapes[i];
                    const local = s.graphic.toLocal(pos);

                    if (s.graphic.containsPoint(local)) {
                        this.shapeManager.removeShape(s);
                        return;
                    }

                }

                // Spawn new shape at click position
                this.shapeManager.spawn(pos.x, pos.y);

            }

        });

    }

    // Update game state each frame
    update(ticker: any) {

        const deltaMS = ticker.deltaMS;
        const deltaSeconds = deltaMS / 1000;

        // Handle automatic shape spawning
        this.spawnTimer += deltaMS;

        if (this.spawnTimer >= this.spawnInterval) {

            this.spawnTimer -= this.spawnInterval;

            const x = this.border.x + Math.random() * 360;
            const y = this.border.y - 50;

            this.shapeManager.spawn(x, y);
        }

        // Update shapes and remove those below screen
        const bottomLimit = this.border.y + 800 + 100;
        this.shapeManager.update(deltaSeconds, bottomLimit);

        // Update displayed statistics
        this.statsUI.update(
            this.shapeManager.shapes.length,
            this.shapeManager.getTotalArea()
        );
    }

    // Setup UI control buttons for spawn rate and gravity
    setupControls() {

        const spawnValue = document.getElementById("spawn-value")!;
        const gravityValue = document.getElementById("gravity-value")!;

        const spawnPlus = document.getElementById("spawn-plus")!;
        const spawnMinus = document.getElementById("spawn-minus")!;

        const gravityPlus = document.getElementById("gravity-plus")!;
        const gravityMinus = document.getElementById("gravity-minus")!;

        // Increase spawn rate
        spawnPlus.addEventListener("click", () => {
            this.spawnRate++;
            spawnValue.textContent = this.spawnRate.toString();
            this.spawnInterval = 1000 / this.spawnRate;
        });

        // Decrease spawn rate (minimum 1)
        spawnMinus.addEventListener("click", () => {
            if (this.spawnRate > 1) {
                this.spawnRate--;
                spawnValue.textContent = this.spawnRate.toString();
                this.spawnInterval = 1000 / this.spawnRate;
            }
        });

        // Increase gravity
        gravityPlus.addEventListener("click", () => {
            this.gravity += 100;
            gravityValue.textContent = this.gravity.toString();
            this.shapeManager.gravity = this.gravity;
        });

        // Decrease gravity
        gravityMinus.addEventListener("click", () => {
            this.gravity -= 100;
            gravityValue.textContent = this.gravity.toString();
            this.shapeManager.gravity = this.gravity;
        });

    }

}