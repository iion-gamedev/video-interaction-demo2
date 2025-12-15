import { Scene } from "phaser";
import { getScaleUtils } from "../utils/scaleUtils";

export class Boot extends Scene {
  constructor() {
    super("Boot");
  }

  init() {
    const {
      canvasWidth,
      canvasHeight,
      scaleFactor,
    } = getScaleUtils(this, true);

    // Store canvas dimensions for later use
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.scaleFactor = scaleFactor;

    // Create loading background
    //this.createLoadingUI();
  }

  createLoadingUI() {
    // Create a background for the loading screen

    // Add loading text
    const loadingText = this.add.text(
      this.canvasWidth / 2,
      this.canvasHeight / 2 - 50 * this.scaleFactor,
      "",
      {
        fontFamily: "FlameBold",
        fontSize: 28 * this.scaleFactor,
        color: "#FFFFFF",
        align: "center",
        stroke: "#E10E14",
        strokeThickness: 5,
      }
    );
    loadingText.setOrigin(0.5);

    // Create loading bar container (background)
    const barWidth = this.canvasWidth * 0.6;
    const barHeight = 25 * this.scaleFactor;
    const borderRadius = 12 * this.scaleFactor; // Rounded corners

    // Create a graphics object for the loading bar background with border
    this.loadingBarContainer = this.add.graphics();

    // Draw the border (red #E10E14)
    this.loadingBarContainer.lineStyle(3 * this.scaleFactor, 0xe10e14, 1);
    this.loadingBarContainer.fillStyle(0x333333, 1); // Dark gray background

    // Draw rounded rectangle for the container
    this.loadingBarContainer.fillRoundedRect(
      this.canvasWidth / 2 - barWidth / 2,
      this.canvasHeight / 2 - barHeight / 2,
      barWidth,
      barHeight,
      borderRadius
    );

    // Draw the border on top of the fill
    this.loadingBarContainer.strokeRoundedRect(
      this.canvasWidth / 2 - barWidth / 2,
      this.canvasHeight / 2 - barHeight / 2,
      barWidth,
      barHeight,
      borderRadius
    );

    // Create a graphics object for the actual loading bar
    this.loadingBarGraphics = this.add.graphics();

    // Store the bar dimensions for updating later
    this.barWidth = barWidth;
    this.barHeight = barHeight;
    this.borderRadius = borderRadius;
    this.barX = this.canvasWidth / 2 - barWidth / 2;
    this.barY = this.canvasHeight / 2 - barHeight / 2;

    // Add percentage text
    this.percentText = this.add.text(
      this.canvasWidth / 2,
      this.canvasHeight / 2 + 40 * this.scaleFactor,
      "0%",
      {
        fontFamily: "BukaBird",
        fontSize: 22 * this.scaleFactor,
        color: "#FFFFFF",
        align: "center",
        stroke: "#000000",
        strokeThickness: 3,
      }
    );
    this.percentText.setOrigin(0.5);

    // Add Lilo & Stitch branding
  }

  preload() {
    this.load.setPath(window.trackingPath);
    this.load.image("iionlogo", "iionlogo.png");
  }

  create() {
    // Sync video container width with game canvas
    const canvas = document.querySelector('#game-container canvas');
    const videoContainer = document.getElementById('video-container');
    const finalScreen = document.getElementById('final-screen');

    if (canvas && videoContainer) {
      const canvasWidth = canvas.style.width;
      console.log('[Boot] Canvas width:', canvasWidth);

      // Set video container width to match canvas
      videoContainer.style.width = canvasWidth;
      videoContainer.style.maxWidth = canvasWidth;

      if (finalScreen) {
        finalScreen.style.width = canvasWidth;
      }
    }

    // Create a transition effect to the main menu
    this.scene.start("Preloader");
  }
}
