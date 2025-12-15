import { Scene } from "phaser";
import { getScaleUtils } from "../utils/scaleUtils";

export class MainMenu extends Scene {
  constructor() {
    super("MainMenu");
  }

  create() {
    const { canvasWidth, canvasHeight, scaleFactor } = getScaleUtils(this, true);

    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
    this.scaleFactor = scaleFactor;

    // Background - hidden initially
    this.bg = this.add.image(canvasWidth * 0.5, canvasHeight * 0, "city");
    this.bg.setOrigin(0.5, 0).setDepth(150);
    this.bg.setScale(scaleFactor * 0.4);
    this.bg.alpha = 0;

    // Initialize DOM video elements (video is in index.html)
    this.initializeVideo();

    // Background graphics
    this.drawgraphicsgrass = this.add.graphics();
    this.drawgraphicsgrass.setDepth(150);
    this.drawgraphicsgrass.fillStyle(0x7B14F0, 1);
    this.drawgraphicsgrass.fillRect(0, this.bg.y + this.bg.displayHeight * 0.5, canvasWidth, canvasHeight);

    // Wooden surface
    this.wooden = this.add.image(canvasWidth * 0.5, this.bg.y + this.bg.displayHeight * 0.5, "wooden");
    this.wooden.setOrigin(0.5, 0).setDepth(150);
    this.wooden.setScale(scaleFactor * 0.5);
    this.wooden.alpha = 1;

    this.drawgraphicslogoback = this.add.graphics();
    this.drawgraphicslogoback.setDepth(150);
    this.drawgraphicslogoback.fillStyle(0x7B14F0, .95);
    this.drawgraphicslogoback.fillRect(0, this.wooden.y + this.wooden.displayHeight * 0.1, canvasWidth, this.wooden.displayHeight * 0.2);

    // Text over first graphics bar
    this.textLogoBack1 = this.add.text(canvasWidth * 0.5, 0, "Real Work, Real Chaos", {
      fontFamily: "Poppins, sans-serif",
      fontSize: Math.round(35 * this.scaleFactor) + "px",
      color: "#FFFFFF",
      fontStyle: "bold",
      align: "center"
    });
    this.textLogoBack1.setOrigin(0.5).setDepth(200);
    console.log(this.drawgraphicslogoback.y, " rffsef")
    this.textLogoBack1.y = this.wooden.y + this.wooden.displayHeight * 0.27;



    this.drawgraphicslogoback2 = this.add.graphics();
    this.drawgraphicslogoback2.setDepth(150);
    this.drawgraphicslogoback2.fillStyle(0x7B14F0, .95);
    this.drawgraphicslogoback2.fillRect(0, this.bg.y + this.bg.displayHeight * 1.95, canvasWidth, canvasHeight * .06);

    // Text over second graphics bar
    this.textLogoBack2 = this.add.text(canvasWidth * 0.5, this.bg.y + this.bg.displayHeight * 1.91 + canvasHeight * 0.05, "Receipts everywhere?", {
      fontFamily: "Poppins, sans-serif",
      fontSize: Math.round(24 * scaleFactor) + "px",
      color: "#FFFFFF",
      fontStyle: "bold",
      align: "center"
    });
    this.textLogoBack2.setOrigin(0.5).setDepth(200);

    console.log(((this.wooden.y + this.wooden.displayHeight * 0.125) / this.canvasHeight) * 1000, " iionlogo y");

    this.iionlogo = this.add.image(canvasWidth * 0.5, this.wooden.y, "iionlogo");
    this.iionlogo.setOrigin(0.5, 0).setDepth(150);
    this.iionlogo.setScale(scaleFactor * 0.5);
    this.iionlogo.alpha = 1;

    this.iionlogo.y = this.wooden.y + this.wooden.displayHeight * 0.125;

    this.stY = this.wooden.y + this.wooden.displayHeight * 0.125;

    // Receipt image
    this.receipt = this.add.image(-canvasWidth * 0.15, this.wooden.y + this.wooden.displayHeight * 0.525, "receipt");
    this.receipt.setOrigin(0.5).setDepth(150);
    this.receipt.setScale(scaleFactor * 0.5).setAngle(-20);
    this.receipt.alpha = 1;

    this.hand76 = this.add.image(canvasWidth * 0.65, canvasHeight * 0.8, "hand");
    this.hand76.setOrigin(0.5).setDepth(150);
    this.hand76.setScale(scaleFactor * 0.2);
    this.hand76.alpha = 1;

    setTimeout(() => {
      this.receiptWobbleTween = this.tweens.add({
        targets: this.receipt,
        angle: { from: -20, to: -15 },
        duration: 800,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut'
      });
    }, 1000);

    // tween x receipt
    this.reTween = this.tweens.add({
      targets: this.receipt,
      x: canvasWidth * 0.5,
      duration: 1000,
      ease: 'Power2',
      yoyo: false,
      repeat: 0
    });

    // Flag to track if game has started
    this.gameStarted = false;
    setTimeout(() => {
      // On click/tap, start the game
      this.input.once('pointerdown', () => {
        console.log('[MainMenu] User clicked - starting game and video');
        if (this.gameStarted) return;
        this.gameStarted = true;

        // Remove intro elements
        if (this.hand76) { this.hand76.destroy(); this.hand76 = null; }
        /* if (this.textLogoBack1) { this.textLogoBack1.destroy(); this.textLogoBack1 = null; }
        if (this.textLogoBack2) { this.textLogoBack2.destroy(); this.textLogoBack2 = null; } */
        //this.textLogoBack1 x tween out
        this.tweens.add({
          targets: [this.textLogoBack1, this.drawgraphicslogoback, this.iionlogo],
          x: canvasWidth * 1.5,
          duration: 1000,
          ease: 'Power2',
          yoyo: false,
          repeat: 0
        });

        this.tweens.add({
          targets: [this.textLogoBack2, this.drawgraphicslogoback2],
          x: canvasWidth * -1.5,
          duration: 1000,
          ease: 'Power2',
          yoyo: false,
          repeat: 0
        });

        /* if (this.drawgraphicslogoback) { this.drawgraphicslogoback.destroy(); this.drawgraphicslogoback = null; }
        if (this.drawgraphicslogoback2) { this.drawgraphicslogoback2.destroy(); this.drawgraphicslogoback2 = null; } */
        if (this.receiptWobbleTween) { this.receiptWobbleTween.stop(); this.receiptWobbleTween = null; }

        console.log('[MainMenu] User clicked - starting game and video');

        // Start the scan animation sequence
        this.createStartScreen();

        // Start video playback
        if (this.videoElement && this.videoContainer) {
          this.videoContainer.style.display = 'block';
          this.videoElement.play()
            .then(() => {
              console.log('[MainMenu] Video started playing');
            })
            .catch((error) => {
              console.error('[MainMenu] Video play error:', error);
              // Try muted
              this.videoElement.muted = true;
              this.videoElement.play().catch(err => console.error('[MainMenu] Muted play failed:', err));
            });
        }
      });
    }, 500);
  }

  // Method to initialize DOM video element (like old project)
  initializeVideo() {
    console.log('[MainMenu] Initializing DOM video...');

    // Get video elements from DOM
    this.videoContainer = document.getElementById('video-container');
    this.videoElement = document.getElementById('game-video');

    if (this.videoElement && this.videoContainer) {
      // Sync video container width with game canvas
      const canvas = document.querySelector('canvas');
      if (canvas) {
        const gameWidth = canvas.style.width;
        if (gameWidth) {
          this.videoContainer.style.width = gameWidth;

          const finalScreen = document.getElementById('final-screen');
          if (finalScreen) {
            finalScreen.style.width = gameWidth;

            // Add click listener to open URL
            finalScreen.onclick = () => {
              window.open('https://www.myob.com/au/products/solo', '_blank');
            };
          }
          console.log('[MainMenu] Container widths set to:', gameWidth);
        }
      }

      // Pause video 0.5 seconds before it ends
      this.videoElement.addEventListener('timeupdate', () => {
        if (this.videoElement && !this.videoPaused) {
          const timeRemaining = this.videoElement.duration - this.videoElement.currentTime;
          if (timeRemaining <= 0.5 && timeRemaining > 0) {
            this.videoElement.pause();
            this.videoPaused = true;
            console.log('[MainMenu] Video paused 0.5s before end');
          }
        }
      });

      // Set up video ended event - cleanup gameplay when video ends
      this.videoElement.addEventListener('ended', () => {
        console.log('[MainMenu] Video ended - cleaning up gameplay');
        this.cleanupGameplay();
      });

      console.log('[MainMenu] DOM Video initialized, waiting for gameplay to start...');
    } else {
      console.warn('[MainMenu] Video element or container not found');
    }
  }

  createStartScreen() {
    console.log('[MainMenu] Creating start screen with scan animation');
    this.reTween.stop();
    this.reTween = null;
    this.tweenReceipt = this.tweens.add({
      targets: this.receipt,
      angle: 0,
      scale: this.scaleFactor * 1,
      duration: 1000,
      ease: 'Power2',
      yoyo: false,
      repeat: 0
    });

    // Fade out wooden surface
    this.tweens.add({
      targets: this.wooden,
      alpha: 0,
      duration: 500,
      delay: 500,
      ease: 'Power2',
      yoyo: false,
      repeat: 0
    });

    const sf = this.scaleFactor;

    // Wait for receipt tween to complete, then start scan animation
    this.time.delayedCall(1000, () => {
      // Create scan line - a bright horizontal line that moves down the receipt
      const receiptBounds = this.receipt.getBounds();

      // Scan line graphics
      this.scanLine = this.add.graphics();
      this.scanLine.setDepth(160); // Above receipt

      // Draw the scan line - bright cyan/white gradient effect
      const lineWidth = receiptBounds.width * 0.9;
      const lineHeight = 8 * sf;
      const startX = receiptBounds.centerX - lineWidth / 2;
      const startY = receiptBounds.top;

      // Create glowing scan line
      this.scanLine.fillStyle(0x00FFFF, 0.9); // Cyan
      this.scanLine.fillRect(startX, startY, lineWidth, lineHeight);

      // Add glow effect using additional lines
      this.scanLine.fillStyle(0x00FFFF, 0.4);
      this.scanLine.fillRect(startX, startY - lineHeight, lineWidth, lineHeight);
      this.scanLine.fillRect(startX, startY + lineHeight, lineWidth, lineHeight);

      this.scanLine.fillStyle(0xFFFFFF, 0.6);
      this.scanLine.fillRect(startX + lineWidth * 0.1, startY + lineHeight * 0.25, lineWidth * 0.8, lineHeight * 0.5);

      // Store scan line start and end positions
      this.scanStartY = receiptBounds.top;
      this.scanEndY = receiptBounds.bottom;
      this.scanCurrentY = this.scanStartY;
      this.scanLineWidth = lineWidth;
      this.scanLineHeight = lineHeight;
      this.scanLineX = startX;

      // Animate the scan line moving down
      this.tweens.add({
        targets: this,
        scanCurrentY: this.scanEndY,
        duration: 1500,
        ease: 'Linear',
        repeat: 1, // Scan twice
        yoyo: false,
        onUpdate: () => {
          this.updateScanLine();
        },
        onComplete: () => {
          // Scan complete - flash effect and fade out
          this.tweens.add({
            targets: this.scanLine,
            alpha: 0,
            duration: 300,
            ease: 'Power2',
            onComplete: () => {
              if (this.scanLine) {
                this.scanLine.destroy();
                this.scanLine = null;
              }

              // Add completion flash on receipt
              const flash = this.add.graphics();
              flash.fillStyle(0xFFFFFF, 0.9);
              flash.fillRect(receiptBounds.left, receiptBounds.top, receiptBounds.width, receiptBounds.height);
              flash.setDepth(161);

              this.tweens.add({
                targets: flash,
                alpha: 0,
                duration: 400,
                ease: 'Power2',
                onComplete: () => {
                  flash.destroy();

                  // Hide receipt
                  this.tweens.add({
                    targets: this.receipt,
                    alpha: 0,
                    duration: 300,
                    ease: 'Power2',
                    onComplete: () => {
                      this.receipt.destroy();
                      this.receipt = null;

                      // Show the app image
                      this.showAppImage();
                    }
                  });
                }
              });
            }
          });
        }
      });
    });
  }

  showAppImage() {
    console.log('[MainMenu] Showing app image');

    // Create app image at center of screen
    this.appImage = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 0.7, "app");
    this.appImage.setOrigin(0.5).setDepth(160);
    this.appImage.setScale(this.scaleFactor * 0.8);
    this.appImage.alpha = 0;

    // Fade in app image
    this.tweens.add({
      targets: this.appImage,
      alpha: 1,
      scale: this.scaleFactor * 1,
      duration: 500,
      ease: 'Back.out',
      onComplete: () => {
        console.log('[MainMenu] App image shown');
      }
    });


    this.clickhandapp = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 0.7, "clickhandapp");
    this.clickhandapp.setOrigin(0.5).setDepth(160);
    this.clickhandapp.setScale(this.scaleFactor * 1);
    this.clickhandapp.alpha = 0;

    this.playeralpha = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 0.7, "playeralpha");
    this.playeralpha.setOrigin(0.5).setDepth(160);
    this.playeralpha.setScale(this.scaleFactor * 1);
    this.playeralpha.alpha = 0;

    this.tweens.add({
      targets: this.clickhandapp,
      alpha: 1,
      duration: 250,
      repeat: -1,
      yoyo: true,
      ease: 'Back.out',
      onComplete: () => {
        console.log('[MainMenu] App image shown');
      }
    });

    this.hand = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 0.735, "hand");
    this.hand.setOrigin(0.5).setDepth(160);
    this.hand.setScale(this.scaleFactor * 0.18);
    this.hand.alpha = 0;

    this.tweens.add({
      targets: this.hand,
      alpha: 1,
      /* scale: this.scaleFactor * 0.16, */
      duration: 500,
      ease: 'Back.out',
      onComplete: () => {
        console.log('[MainMenu] Hand shown - starting click animation');

        // Click animation - repeating tap effect
        this.handClickTween = this.tweens.add({
          targets: this.hand,
          y: this.hand.y - 5,
          /*  scale: this.scaleFactor * 0.11, */ // Scale down for "press"
          duration: 200,
          ease: 'Power2.easeIn',
          yoyo: true, // Scale back up
          repeat: -1, // Repeat forever
          repeatDelay: 200, // Pause between clicks
          onYoyo: () => {
            // Add a small bounce on release
            this.tweens.add({
              targets: this.hand,
              y: this.hand.y - 5,
              duration: 200,
              yoyo: true,
              ease: 'Sine.easeOut'
            });
          }
        });
      }
    });

    this.input.off("pointerdown");
    this.input.off("pointerup");

    this.input.on("pointerdown", () => {

      this.playeralpha = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 0.7, "playeralpha");
      this.playeralpha.setOrigin(0.5).setDepth(160);
      this.playeralpha.setScale(this.scaleFactor * 1);
      this.playeralpha.alpha = 1;
      this.input.off("pointerdown");
      this.input.off("pointerup");
      /* this.playeralphaover = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 0.7, "playeralphaover");
      this.playeralphaover.setOrigin(0.5).setDepth(160);
      this.playeralphaover.setScale(this.scaleFactor * 1);
      this.playeralphaover.alpha = 1; */

      this.playerreceipt = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 1.5, "playerreceipt");
      this.playerreceipt.setOrigin(0.5).setDepth(160);
      this.playerreceipt.setScale(this.scaleFactor * .775);
      this.playerreceipt.alpha = 1;

      this.tweens.add({
        targets: this.playerreceipt,
        y: this.canvasHeight * 0.9,
        duration: 1000,
        delay: 500,
        ease: 'Back.out',
        onComplete: () => {
          console.log('[MainMenu] Player receipt shown');
          this.tweens.add({
            targets: this.playerreceipt,
            y: this.canvasHeight * 0.525,
            duration: 1000,
            delay: 1000,
            ease: 'Back.out',
            onComplete: () => {
              console.log('[MainMenu] Player receipt shown');
              this.hand = this.add.image(this.canvasWidth * 0.65, this.canvasHeight * 0.95, "hand");
              this.hand.setOrigin(0.5).setDepth(160);
              this.hand.setScale(this.scaleFactor * 0.18);
              this.hand.alpha = 1;

              this.input.on("pointerdown", () => {
                //add 
                this.playerafterreceipt = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 1.425, "playerafterreceipt");
                this.playerafterreceipt.setOrigin(0.5).setDepth(160);
                this.playerafterreceipt.setScale(this.scaleFactor * 1);
                this.playerafterreceipt.alpha = 1;

                //tween y this.playerafterreceipt
                this.tweens.add({
                  targets: this.playerafterreceipt,
                  y: this.canvasHeight * 0.675,
                  duration: 1000,
                  delay: 0,
                  ease: 'Back.out',
                  onComplete: () => {
                    console.log('[MainMenu] Player after receipt shown - stopping video');

                    //tween this.bg2 alpha 1
                    this.tweens.add({
                      targets: this.bg2,
                      alpha: 1,
                      duration: 1000,
                      delay: 1500,
                      ease: 'Back.out',
                      onComplete: () => {
                        console.log('[MainMenu] Player after receipt shown - stopping video');
                        this.bg2 = this.add.image(this.appImage.x + this.appImage.displayWidth * .0225, this.canvasHeight * .7, "bg2");
                        this.bg2.setOrigin(0.5).setDepth(210);
                        this.bg2.setScale(this.scaleFactor * 1);
                        this.bg2.alpha = 0;

                        //tween bg2
                        this.tweens.add({
                          targets: this.bg2,
                          alpha: 1,
                          duration: 1000,
                          delay: 0,
                          ease: 'Back.out',
                          onComplete: () => {
                            console.log('[MainMenu] Player after receipt shown - stopping video');
                          }
                        });

                        this.input.off("pointerdown");
                        this.input.off("pointerup");

                        this.mobile3 = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 1.35, "mobile3");
                        this.mobile3.setOrigin(0.5, 0).setDepth(210);
                        this.mobile3.setScale(this.scaleFactor * .4);
                        this.mobile3.alpha = 1;

                        this.iionlogo = this.add.image(this.canvasWidth * 0.5, this.stY, "iionlogo");
                        this.iionlogo.setOrigin(0.5, 0).setDepth(300);
                        this.iionlogo.setScale(this.scaleFactor * 0.5);
                        this.iionlogo.alpha = 1;

                        // Text above CTA button
                        this.ctaText = this.add.text(this.canvasWidth * 0.5, this.stY + this.iionlogo.displayHeight * 1.75, "Life looks good with \nless admin.", {
                          fontFamily: "Poppins, sans-serif",
                          fontSize: Math.round(46 * this.scaleFactor) + "px",
                          color: "#FFFFFF",
                          fontStyle: "bold",
                          align: "center"
                        });
                        this.ctaText.setOrigin(0.5).setDepth(300);

                        this.ctaBtn = this.add.image(this.canvasWidth * 0.5, this.stY + this.iionlogo.displayHeight * 2.45, "ctaBtn");
                        this.ctaBtn.setOrigin(0.5, 0).setDepth(300);
                        this.ctaBtn.setScale(this.scaleFactor * 0.16);
                        this.ctaBtn.alpha = 1;

                        this.tweens.add({
                          targets: this.mobile3,
                          alpha: 1,
                          y: this.ctaBtn.y + this.ctaBtn.displayHeight,
                          duration: 1000,
                          delay: 0,
                          ease: 'Back.out',
                          onComplete: () => {
                            console.log('[MainMenu] Player after receipt shown - stopping video');
                            //keep hovering this.mobile3
                            this.tweens.add({
                              targets: this.mobile3,
                              y: this.ctaBtn.y + this.ctaBtn.displayHeight * 1.1,
                              duration: 1000,
                              delay: 0,
                              repeat: -1,
                              yoyo: true,
                              ease: 'Back.in',
                              onComplete: () => {
                                console.log('[MainMenu] Player after receipt shown - stopping video');
                              }
                            });
                            // input down window open
                            this.input.on("pointerdown", () => {
                              console.log('[MainMenu] User clicked - opening window');
                              window.open('https://www.myob.com/au/products/solo', '_blank');
                            });
                          }
                        });
                      }
                    });

                  }
                });
              });

              this.input.on("pointerup", () => {

              });
            }
          });
        }
      });
    });
    this.input.on("pointerup", () => {
      this.input.off("pointerdown");
      this.input.off("pointerup");
    });



    this.bg = this.add.image(this.appImage.x + this.appImage.displayWidth * .0225, this.canvasHeight * .7, "bg");
    this.bg.setOrigin(0.5).setDepth(170);
    this.bg.setScale(this.scaleFactor * 1);
    this.bg.alpha = 1;

    this.playeroutline = this.add.image(this.canvasWidth * 0.5, this.canvasHeight * 0.7, "playeroutline");
    this.playeroutline.setOrigin(0.5).setDepth(170);
    this.playeroutline.setScale(this.scaleFactor * 1);
    this.playeroutline.alpha = 1;

  }

  updateScanLine() {
    if (!this.scanLine) return;

    const lineHeight = this.scanLineHeight;
    const lineWidth = this.scanLineWidth;
    const startX = this.scanLineX;
    const currentY = this.scanCurrentY;

    // Clear and redraw scan line at new position
    this.scanLine.clear();

    // Main scan line
    this.scanLine.fillStyle(0x00FFFF, 0.9);
    this.scanLine.fillRect(startX, currentY, lineWidth, lineHeight);

    // Glow above
    this.scanLine.fillStyle(0x00FFFF, 0.4);
    this.scanLine.fillRect(startX, currentY - lineHeight, lineWidth, lineHeight);

    // Glow below
    this.scanLine.fillStyle(0x00FFFF, 0.3);
    this.scanLine.fillRect(startX, currentY + lineHeight, lineWidth, lineHeight * 0.5);

    // Bright center
    this.scanLine.fillStyle(0xFFFFFF, 0.7);
    this.scanLine.fillRect(startX + lineWidth * 0.1, currentY + lineHeight * 0.3, lineWidth * 0.8, lineHeight * 0.4);
  }

  cleanupGameplay() {
    console.log('[MainMenu] Cleaning up gameplay elements');

    // Fade out elements
    const elementsToFadeOut = [];

    if (this.receipt) elementsToFadeOut.push(this.receipt);
    if (this.wooden) elementsToFadeOut.push(this.wooden);
    if (this.drawgraphicsgrass) elementsToFadeOut.push(this.drawgraphicsgrass);
    if (this.bg) elementsToFadeOut.push(this.bg);

    this.tweens.add({
      targets: elementsToFadeOut,
      alpha: 0,
      duration: 800,
      ease: "Power2",
      onComplete: () => {
        elementsToFadeOut.forEach(el => {
          if (el && el.destroy) {
            el.destroy();
          }
        });
        console.log('[MainMenu] Gameplay cleanup complete');
      }
    });

    // Show final screen
    /* setTimeout(() => {
      this.finalCTAPage();
    }, 400); */
  }

  finalCTAPage() {
    console.log('[MainMenu] Final CTA page - showing DOM final screen');

    // Hide game canvas
    const gameElement = document.getElementById('app');
    if (gameElement) {
      gameElement.style.display = 'none';
    }

    // Hide video container
    if (this.videoContainer) {
      this.videoContainer.style.display = 'none';
    }

    // Show final screen with fade-in
    const finalScreen = document.getElementById('final-screen');
    if (finalScreen) {
      finalScreen.style.display = 'block';
      // Force reflow
      finalScreen.offsetHeight;
      finalScreen.style.opacity = '1';
    }

    console.log('[MainMenu] Final CTA page complete');
  }
}
