/* import { Boot } from "./scenes/Boot"; */
import { MainMenu } from "./scenes/MainMenu";
import { Preloader } from "./scenes/Preloader";
import { Boot } from "./scenes/Boot";
const DEFAULT_WIDTH = 1080;
const DEFAULT_HEIGHT = 1920;
let isMobileDevice = /Mobi|Android/i.test(navigator.userAgent);
const config = {
  type: Phaser.AUTO,
  parent: "game-container",
  width: DEFAULT_WIDTH,
  height: DEFAULT_HEIGHT,
  scale: {
    mode: isMobileDevice ? Phaser.Scale.ENVELOP : Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  transparent: true,
  scene: [Boot, Preloader, MainMenu],
  dom: {
    createContainer: true,
  },
  fps: {
    target: 60, // Target FPS
    forceSetTimeOut: true, // Ensures consistent timing
  },
};

export default new Phaser.Game(config);
