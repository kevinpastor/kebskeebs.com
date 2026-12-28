---
order: 18
title: Firmware
---

# 17. Firmware

Flashing the keyboard installs new firmware on the nice!nano. The default firmware is prebuilt and available on the [Challenger releases page](https://github.com/kevinpastor/challenger/releases).

Download the `.uf2` file from the latest release. The default firmware is built for Challenger PCB v0.1 with a nice!nano v2, and includes:

- ZMK 0.4
- The nice!view, via the [nice!view Elemental](https://github.com/kevinpastor/nice-view-elemental) module
- [ZMK Studio](https://zmk.dev/docs/features/studio) support

> Only flash a `.uf2` file built for Challenger PCB v0.1. Firmware built for a different board or revision may not work.

1. Download the `.uf2` file from the [Challenger releases page](https://github.com/kevinpastor/challenger/releases).
2. Connect the keyboard to your computer over USB-C.

    [![Keyboard connected to a computer over USB-C](/docs/firmware/step-1_thumbnail.png)](/docs/firmware/step-1.png)

3. Double-tap the reset button within 500ms.
    * The keyboard should appear as a USB drive called `NICENANO`.

    [![Reset button](/docs/firmware/step-2_thumbnail.png)](/docs/firmware/step-2.png)

4. Copy the `.uf2` file into the mounted drive.
    * An error may be reported after copying the file, but [this is expected](https://zmk.dev/docs/troubleshooting/flashing-issues#file-transfer-error) and can be ignored.
    * Once flashed, the drive will disappear and the keyboard will restart automatically.

5. Wait for the keyboard to reboot, then disconnect it.

To flash a newer firmware later, repeat the steps above with the new `.uf2` file.

## ZMK Studio

The default firmware has ZMK Studio support enabled, so the keymap can be changed at runtime without flashing new firmware. Open [ZMK Studio](https://zmk.studio/) in a Chromium-based browser, connect the keyboard over USB, and unlock it with the `UNLCK` key on the third layer. See the [ZMK Studio documentation](https://zmk.dev/docs/features/studio) for details.
