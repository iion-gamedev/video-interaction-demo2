import { Scene } from "phaser";
import { getScaleUtils } from "../utils/scaleUtils";

export class Preloader extends Scene {
  constructor() {
    super("Preloader");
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
  }

  preload() {
    this.add.sprite(this.canvasWidth / 2, this.canvasHeight * .4, "iionlogo").setScale(.8);
    let bar = this.add.rectangle(
      this.canvasWidth / 2,
      this.canvasHeight / 2,
      560,
      10,
      0xc9c9c9
    );
    bar.width = 590;
    bar.alpha = 0.4;

    let progress = this.add.rectangle(
      this.canvasWidth / 2,
      this.canvasHeight / 2,
      560,
      10,
      0xffffff
    );
    progress.alpha = 0.8;
    this.load.on("progress", (value) => {
      progress.width = 590 * value;
    });
    this.load.on(
      "complete",
      () => {
        setTimeout(() => {
          this.scene.start("MainMenu");
        }, 250);
      },
      this
    );

    this.load.setPath("assets");
    this.load.image("city", "city.png");
    /*     this.load.image("road", "road2.png"); */
    this.load.image("app", "player1.png");
    this.load.image("clickhandapp", "player2.png");
    this.load.image("iionorb", "iionorb.png");

    /*   this.load.image("trees", "trees.png"); */
    /* this.load.image("iionblack", "iionlogoblack.png"); */
    this.load.image("hand", "hand.png");
    this.load.image("finalpage", "finalpage.png");
    this.load.image("finallogo", "finallogo.png");
    this.load.image("wooden", "wooden.png");
    this.load.image("receipt", "receipt.png");
    this.load.image("playeralpha", "playeralpha.png");
    this.load.image("playerreceipt", "playerreceipt.png");
    this.load.image("playeroutline", "playeroutline.png");
    this.load.image("playerafterreceipt", "playerafterreceipt.png");
    this.load.image("bg", "bg.png");
    this.load.image("bg2", "bg2.png");
    this.load.image("mobile2", "mobile2.png");
    this.load.image("mobile3", "mobile3.png");
    this.load.image("ctaBtn", "ctabtn.png");

  }

}
