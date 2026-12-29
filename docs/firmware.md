---
order: 18
title: Firmware
---

# 17. Firmware

1. Download the latest `.uf2` file from the [Challenger releases page](https://github.com/kevinpastor/challenger/releases).

2. Connect the keyboard to your computer over USB-C.

    [![Keyboard connected to a computer over USB-C](/docs/firmware/step-1_thumbnail.png)](/docs/firmware/step-1.png)

3. Double-tap the reset button within 500ms.
    * The keyboard should appear as a USB drive called `NICENANO`.

    [![Reset button](/docs/firmware/step-2_thumbnail.png)](/docs/firmware/step-2.png)

4. Copy the `.uf2` file into the mounted drive.
    * An error may be reported after copying the file, but [this is expected](https://zmk.dev/docs/troubleshooting/flashing-issues#file-transfer-error) and can be ignored.
    * The drive disappears and the keyboard restarts automatically once flashed.

For additional help, see ZMK's [flashing issues troubleshooting page](https://zmk.dev/docs/troubleshooting/flashing-issues).
