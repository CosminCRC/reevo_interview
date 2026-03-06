import { Container } from "pixi.js";
import { FallingShape } from "../objects/FallingShape";

export class ShapeManager {

    shapes: FallingShape[] = [];
    gravity = 800;

    constructor(private container: Container) {}

    spawn(x: number, y: number) {

        const type = Math.floor(Math.random() * 3);
        const color = Math.random() * 0xffffff;

        const shape = new FallingShape(type, color);

        shape.graphic.x = x;
        shape.graphic.y = y;

        this.container.addChild(shape.graphic);

        this.shapes.push(shape);
    }

    update(deltaSeconds: number, bottomLimit: number) {

        for (let i = this.shapes.length - 1; i >= 0; i--) {

            const s = this.shapes[i];

            s.velocityY += this.gravity * deltaSeconds;
            s.graphic.y += s.velocityY * deltaSeconds;

            if (s.graphic.y > bottomLimit) {

                this.container.removeChild(s.graphic);
                s.graphic.destroy();
                this.shapes.splice(i, 1);
            }
        }
    }

    getTotalArea() {
        return this.shapes.reduce((sum, s) => sum + s.area, 0);
    }

    removeShape(shape: FallingShape) {

        const index = this.shapes.indexOf(shape);
        if (index !== -1) {

            this.container.removeChild(shape.graphic);
            shape.graphic.destroy();
            this.shapes.splice(index, 1);
        }
    }

}