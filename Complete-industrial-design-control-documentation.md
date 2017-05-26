## V-Model

We are using V-model to valiadte the product at each level i.e, System level, Sub-system level and Component level.

![v-model](https://cloud.githubusercontent.com/assets/22140959/20615777/f5095388-b302-11e6-9302-522cb03f8790.png)
fig.52

### System Level

1. Raspberry Pi3
2. Bot
3. ROS(Robot operating system)

### Sub-System Level

>#### Electrical

1. Sensor module
2. Power supply module
3. GPIO pins extension
4. Motor driver module


<div class="page-break"></div>

>#### Mechanical

1. Frame.
2. Outer cover of bot.

>#### Software

**Packages**

1. Mapping
2. AMCL
3. Odometry

### Component Level

>#### Electrical

1. Ultrasonic sensor(HCSR04)
2. IMU(GY-87 module)
3. Motor
4. Motor driver(MD30C DC Motor Driver)
5. Arduino board
6. Battery
7. Battery charger

>#### Mechanical

1. Nuts and Bolts
2. Shaft
3. Motor clamps
4. Holders
5. Bearings
6. Wheels

<div class="page-break"></div>

>#### Software

1. ROS base
2. ROS description

### Validation

1. Ultrasonic Sensor(HCSR04)

  Ultrasonic sensor will be connected to Raspberry Pi3 and and then it will be checked.

2. IMU (GY-87 modue)

  IMU will be connected to Raspberry Pi3 and then readings of accelerometer, gyroscope and barometer will be checked.

3. Raspberry Pi3

  Raspberry Pi3 will be connected to laptop using USB and several programs will be runned on it.

4. Motor driver (MD30C DC Motor Driver)

  Motor driver will be connected to motor and power supply to the driver will be provided from battery and checked.

5. Motor

  Motor will be connected to motor driver(T-Rex DAGU) and it will be checked.

6. Rotary 24-pluse encoder

  Encoder will be connected to Raspberry Pi3 and readings will be checked.

7. Battery charger

  It will be connected to the battery and will be checked for how much time it will take to charge battery completely.

8. Bot should carry payload of 20Kg
  While designing the bot in the solidworks 20Kg load was applied and checked. The testing was successful.
once the bot is manufactured 20Kg load will be applied and it will be checked.
