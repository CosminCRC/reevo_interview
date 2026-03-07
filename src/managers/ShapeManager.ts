import { Container } from "pixi.js";
import { FallingShape } from "../objects/FallingShape";

export class ShapeManager {

    shapes: FallingShape[] = [];
    gravity = 800;

    constructor(private container: Container) {}

    // Spawns a new falling shape at the specified position
    spawn(x: number, y: number) {

        const type = Math.floor(Math.random() * 3);
        const color = Math.random() * 0xffffff;

        const shape = new FallingShape(type, color);

        shape.graphic.x = x;
        shape.graphic.y = y;

        this.container.addChild(shape.graphic);

        this.shapes.push(shape);
    }

    // Updates all shapes' positions based on gravity and removes shapes that fall past the bottom limit
    update(deltaSeconds: number, bottomLimit: number) {

        for (let i = this.shapes.length - 1; i >= 0; i--) {

            const s = this.shapes[i];

            // Apply gravity to vertical velocity
            s.velocityY += this.gravity * deltaSeconds;
            s.graphic.y += s.velocityY * deltaSeconds;

            // Remove shape if it falls below the bottom limit
            if (s.graphic.y > bottomLimit) {

                this.container.removeChild(s.graphic);
                s.graphic.destroy();
                this.shapes.splice(i, 1);
            }
        }
    }

    // Calculates the total area of all active shapes
    getTotalArea() {
        return this.shapes.reduce((sum, s) => sum + s.area, 0);
    }

    // Removes a specific shape from the manager and cleans up resources
    removeShape(shape: FallingShape) {
        const index = this.shapes.indexOf(shape);
        if (index !== -1) {

            this.container.removeChild(shape.graphic);
            shape.graphic.destroy();
            this.shapes.splice(index, 1);
        }
    }

}