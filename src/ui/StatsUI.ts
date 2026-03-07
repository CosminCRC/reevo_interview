import { Text } from "pixi.js";

// UI component for displaying shape statistics
export class StatsUI {

    shapeText: Text;
    areaText: Text;

    constructor(x: number, y: number) {

        // Initialize text display for shape count
        this.shapeText = new Text({
            text: "Shapes: 0",
            style: { fill: 0xffffff, fontSize: 20 }
        });

        // Initialize text display for total area
        this.areaText = new Text({
            text: "Area: 0 px²",
            style: { fill: 0xffffff, fontSize: 20 }
        });

        // Position shape text at specified coordinates
        this.shapeText.x = x;
        this.shapeText.y = y;

        // Position area text below shape text
        this.areaText.x = x;
        this.areaText.y = y + 25;
    }

    // Update statistics display with current values
    update(shapeCount: number, area: number) {

        this.shapeText.text = `Shapes: ${shapeCount}`;
        this.areaText.text = `Area: ${Math.round(area)} px²`;

    }

}