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

    init() {

        const canvasWidth = 360;
        const canvasHeight = 800;

        this.border = new Graphics()
            .rect(0, 0, canvasWidth, canvasHeight)
            .stroke({ width: 3, color: 0xffffff });

        this.border.x = this.app.screen.width / 2 - canvasWidth / 2;
        this.border.y = this.app.screen.height / 2 - canvasHeight / 2;

        this.app.stage.addChild(this.border);

        const shapesContainer = new Container();
        this.shapeManager = new ShapeManager(shapesContainer);

        const maskRect = new Graphics()
            .rect(this.border.x, this.border.y, canvasWidth, canvasHeight)
            .fill(0xffffff);

        this.app.stage.addChild(maskRect);
        
        
        shapesContainer.mask = maskRect;

        this.app.stage.addChild(shapesContainer);

        this.statsUI = new StatsUI(this.border.x + 10, this.border.y + 10);

        this.app.stage.addChild(this.statsUI.shapeText);
        this.app.stage.addChild(this.statsUI.areaText);

        this.setupInput(canvasWidth, canvasHeight);

        this.app.stage.eventMode = "static";
        this.app.stage.hitArea = this.app.screen;

        this.setupControls();

        this.app.ticker.add(this.update.bind(this));
    }

    setupInput(width: number, height: number) {

        this.app.stage.on("pointerdown", (event: any) => {

            const pos = event.global;

            if (
                pos.x >= this.border.x &&
                pos.x <= this.border.x + width &&
                pos.y >= this.border.y &&
                pos.y <= this.border.y + height
            ) {

                //delete shape if clicked on it
                for (let i = this.shapeManager.shapes.length - 1; i >= 0; i--) {

                    const s = this.shapeManager.shapes[i];

                    const local = s.graphic.toLocal(pos);

                    if (s.graphic.containsPoint(local)) {
                        this.shapeManager.removeShape(s);
                        return;
                    }

                }

                this.shapeManager.spawn(pos.x, pos.y);

            }

        });

    }

    update(ticker: any) {

        const deltaMS = ticker.deltaMS;
        const deltaSeconds = deltaMS / 1000;

        this.spawnTimer += deltaMS;

        if (this.spawnTimer >= this.spawnInterval) {

            this.spawnTimer -= this.spawnInterval;

            const x = this.border.x + Math.random() * 360;
            const y = this.border.y - 50;

            this.shapeManager.spawn(x, y);
        }

        const bottomLimit = this.border.y + 800 + 100;

        this.shapeManager.update(deltaSeconds, bottomLimit);

        this.statsUI.update(
            this.shapeManager.shapes.length,
            this.shapeManager.getTotalArea()
        );
    }

    setupControls() {

    const spawnValue = document.getElementById("spawn-value")!;
    const gravityValue = document.getElementById("gravity-value")!;

    const spawnPlus = document.getElementById("spawn-plus")!;
    const spawnMinus = document.getElementById("spawn-minus")!;

    const gravityPlus = document.getElementById("gravity-plus")!;
    const gravityMinus = document.getElementById("gravity-minus")!;

    spawnPlus.addEventListener("click", () => {
        this.spawnRate++;
        spawnValue.textContent = this.spawnRate.toString();
        this.spawnInterval = 1000 / this.spawnRate;
    });

    spawnMinus.addEventListener("click", () => {
        if (this.spawnRate > 1) {
            this.spawnRate--;
            spawnValue.textContent = this.spawnRate.toString();
            this.spawnInterval = 1000 / this.spawnRate;
        }
    });

    gravityPlus.addEventListener("click", () => {
        this.gravity += 100;
        gravityValue.textContent = this.gravity.toString();
        this.shapeManager.gravity = this.gravity;
    });

    gravityMinus.addEventListener("click", () => {
        this.gravity -= 100;
        gravityValue.textContent = this.gravity.toString();
        this.shapeManager.gravity = this.gravity;
    });

}

}