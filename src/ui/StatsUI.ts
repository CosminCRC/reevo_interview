import { Text } from "pixi.js";

export class StatsUI {

    shapeText: Text;
    areaText: Text;

    constructor(x: number, y: number) {

        this.shapeText = new Text({
            text: "Shapes: 0",
            style: { fill: 0xffffff, fontSize: 20 }
        });

        this.areaText = new Text({
            text: "Area: 0 px²",
            style: { fill: 0xffffff, fontSize: 20 }
        });

        this.shapeText.x = x;
        this.shapeText.y = y;

        this.areaText.x = x;
        this.areaText.y = y + 25;
    }

    update(shapeCount: number, area: number) {

        this.shapeText.text = `Shapes: ${shapeCount}`;
        this.areaText.text = `Area: ${Math.round(area)} px²`;

    }

}