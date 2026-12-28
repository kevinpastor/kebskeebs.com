---
order: 18
title: Firmware
---

# 17. Firmware

**Only flash firmware built for Challenger PCB v0.1.**

1. Download the latest `.uf2` file from the [Challenger releases page](https://github.com/kevinpastor/challenger/releases).
    * Challenger PCB v0.1 with a nice!nano v2
    * ZMK 0.4
    * nice!view Elemental module
    * ZMK Studio support

2. Connect the keyboard to your computer over USB-C.

    [![Keyboard connected to a computer over USB-C](/docs/firmware/step-1_thumbnail.png)](/docs/firmware/step-1.png)

3. Double-tap the reset button within 500ms.
    * The keyboard should appear as a USB drive called `NICENANO`.

    [![Reset button](/docs/firmware/step-2_thumbnail.png)](/docs/firmware/step-2.png)

4. Copy the `.uf2` file into the mounted drive.
    * An error may be reported after copying the file, but [this is expected](https://zmk.dev/docs/troubleshooting/flashing-issues#file-transfer-error) and can be ignored.
    * The drive disappears and the keyboard restarts automatically once flashed.

5. (Optional) Open [ZMK Studio](https://zmk.studio/) in a Chromium-based browser and connect the keyboard over USB.
    * Unlock it with the `UNLCK` key on the third layer.
    * See the [ZMK Studio documentation](https://zmk.dev/docs/features/studio) for details.
