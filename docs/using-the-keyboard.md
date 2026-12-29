---
order: 19
title: Using the Keyboard
---

# 18. Using the Keyboard

Turn the keyboard on with the power switch, then connect it over USB-C or Bluetooth.

The Challenger has three layers. Hold the right thumb key (`L_2`) for the second layer, or the left thumb key (`L_3`) for the third layer. Blank keys on the second and third layers are transparent and fall through to the layer below. The blank pinky key on the base layer is unbound. `PER` is the Period key.

### Base Layer

```
      +-----+-----+-----+-----+-----+-----+-----+
      |ESC  |1    |2    |3    |4    |5    |6    |
      +-----+-----+-----+-----+-----+-----+-----+
      |     |Q    |W    |E    |R    |T    |7    |
      +-----+-----+-----+-----+-----+-----+-----+
      |TAB  |A    |S    |D    |F    |G    |8    |
+-----+-----+-----+-----+-----+-----+-----+-----+
|ENTER|SHIFT|Z    |X    |C    |V    |B    |9    |
+-----+-----+-----+-----+-----+-----+-----+-----+
|BSPC |CTRL |ALT  |    +-----+ +-----+ +-----+
+-----+-----+-----+    |L_3  | |L_2  | |SPACE|
                       +-----+ +-----+ +-----+
```

### Second Layer

```
      +-----+-----+-----+-----+-----+-----+-----+
      |GRAVE|     |     |     |     |     |     |
      +-----+-----+-----+-----+-----+-----+-----+
      |[    |P    |O    |I    |U    |Y    |=    |
      +-----+-----+-----+-----+-----+-----+-----+
      |]    |SEMI |L    |K    |J    |H    |-    |
+-----+-----+-----+-----+-----+-----+-----+-----+
|'    |\    |SLASH|PER  |COMMA|M    |N    |0    |
+-----+-----+-----+-----+-----+-----+-----+-----+
|DEL  |     |     |    +-----+ +-----+ +-----+
+-----+-----+-----+    |     | |L_2  | |     |
                       +-----+ +-----+ +-----+
```

### Third Layer

```
      +-----+-----+-----+-----+-----+-----+-----+
      |UNLCK|F1   |F2   |F3   |F4   |F5   |F6   |
      +-----+-----+-----+-----+-----+-----+-----+
      |     |     |UP   |     |     |     |F7   |
      +-----+-----+-----+-----+-----+-----+-----+
      |CAPS |LEFT |DOWN |RIGHT|     |     |F8   |
+-----+-----+-----+-----+-----+-----+-----+-----+
|F9   |     |     |     |F12  |F11  |F10  |F9   |
+-----+-----+-----+-----+-----+-----+-----+-----+
|LGUI |     |     |    +-----+ +-----+ +-----+
+-----+-----+-----+    |L_3  | |     | |     |
                       +-----+ +-----+ +-----+
```

### ZMK Studio

The default firmware supports [ZMK Studio](https://zmk.studio/), so the keymap can be changed at runtime without flashing new firmware. Connect the keyboard over USB, hold `L_3` and press `UNLCK` (the Esc key position) on the third layer to unlock it. See the [ZMK Studio documentation](https://zmk.dev/docs/features/studio) for how to use it.
