import { Graphics } from "pixi.js";

export class FallingShape {

    graphic: Graphics;
    velocityY = 0;
    area = 0;
    

    constructor(type: number, color: number) {
        this.graphic = new Graphics();
        this.graphic.eventMode = "static";

        this.graphic.fill(color);

        switch (type) {

            case 0:
                this.graphic.circle(0, 0, 20);
                this.area = Math.PI * 20 * 20;
                break;

            case 1:
                this.graphic.rect(-20, -20, 40, 40);
                this.area = 40 * 40;
                break;

            case 2:
                this.graphic.moveTo(0, -25);
                this.graphic.lineTo(25, 25);
                this.graphic.lineTo(-25, 25);
                this.graphic.closePath();
                this.area = 0.5 * 50 * 50;
                break;
        }

        this.graphic.fill();
    }

}