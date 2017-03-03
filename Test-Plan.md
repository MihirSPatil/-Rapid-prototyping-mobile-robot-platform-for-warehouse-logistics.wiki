>## Test Plan

>### Introduction

The purpose of this document is to provide the information about the test approach for the Rapid Prototyping Platform For Mobile Robotics. This includes components/software that should to be tested, test methodologies, resources required.

#### Objectives:
* To identify the components/software that should be tested
* To identify the criteria of components/software that should be tested
* To ensure all the components, modules and the system work as intended

#### References:
* Test plan template IEEE-829
* Master test plan

>### Test Items

This section provides the details about the component/hardware that should be tested.

|Slno|Components|
|-----|-------------------------------------------------------------------|
| 1 | Raspberry Pi3 |
| 2 | Planetary Geared Motors |
| 3 | Ultrasonic Sensors |
| 4 | Motor Driver |
| 5 | KT-684 Relay and 5V relay |
| 6 | Camera |
| 7 | Lidar |
| 8 | Kinect |
| 9 | 12V Buzzer |
| 10 | IMU(GY-87) |
| 11 | Arduino Pro Mini |
| 12 | Rotary encoders |
| 13 | Raspberry Pi3 shield |
| 14 | Li-Po battery(22.2 V and 7.4 V) |


| Unit | |
|---------------------|-------------------------------------------------------------------------------------------|
| Actuation unit | Motors + Motor driver + Battery + Charger |
| Sensors unit | 1.Sensors + Raspberry Pi3 + Battery     2.Senors + Arduino Nano  |
| Additional modules | 1.Camera + laptop  2.Kinect +  laptop  + Power Supply |
| Switching circuit | Arduino Pro Mini + relay + resistors + Encoder+ Bluetooth module |

>### Features To Be Tested

Following table shows the criteria of the each component that should be tested

| Slno | Components | Criteria to be tested |
|-------|-------------------------------------|------------------------------------------------------------------------------------------------|
| 1 | Raspberry Pi3 | Proper communication, compatibility with ROS.|
| 2 | Planetary Geared Motors | Speed, clockwise and anti-clockwise rotation of motor shaft. |
| 3 | Ultrasonic Sensors | Range of the sensor,Obstacle detection |
| 4 | Motor Driver | Proper communication with motor, controlling speed of motor. |
| 5 | KT-684 Relay and 5V relay | NO and NC working properly. |
| 6 | Camera | Clarity and compatibility with raspberry pi3 and also with laptop. |
| 7 | Lidar | Communication with raspberry pi3, range and object detection. |
| 8 | Kinect | Communication with laptop and visual feedback. |
| 9 | 12V Buzzer | Audio |
| 10 | IMU(GY-87) | Module communicating properly with arduino and readings of accelerometer, gyroscope and barometer |
| 11 | Arduino Pro Mini | Serial communication by blinking LED. |
| 12 | Rotary encoders | Pose,velocity and Position feedback |
| 13 | Raspberry Pi3 shield | 1.Checking connectivity between each GPIO pin and shield pin  2.Connecting the sensor and reading the values |
| 14 | Li-Po battery(22.2 V and 7.4 V) | Voltage check, current check and total time of discharge |


| Unit | |
|---------------------------------|-----------------------------------------------------------------------------------------------|
| Actuation unit | 1.Proper connection and interface between all the components 2.Motor speed control and torque according to user input. |
| Sensors unit | 1.Proper connection and interface between all the sensors and controller. 2.Proper communication with raspberry pi3 3.Readings of sensors |
| Additional modules | 1.Proper connection and interface between the components. 2.Compatibility with the ROS and Raspberry Pi3 3.Readings of the sensors |
| Switching circuit | 1.Connectivity Check 2.Voltage reading 3.Switching of relay 4.Checking connection between Charger circuit and battery. |

>### Approach


| Slno | Components | Testing Method |
|---------|------------------------------------------------------------------|-----------------------------------------------------------------------|
| 1 | Raspberry Pi3 | 1.Connecting raspberry pi3 to the system and dumping basic code it is checked. 2.Then ROS is installed and in built packages are tested. |
| 2 | Planetary Geared Motors | Motors are connected to motor driver then power supply is provided. Then code is dumped to built-in arduino of the driver and tested.  |
| 3 | Ultrasonic Sensors | Sensors are connected to arduino and ultrasonic sensor code is dumped and then range of the sensor is tested. |
| 4 | Motor Driver | 1.Without load first driver output is checked using multimeter and also varying PWM pin we will check output. 2.Then motor is connected and checked. |
| 5 | KT-684 Relay and 5V relay | 1.First without connecting to power supply it is checked using multimeter. 2.Then power supply is provided and checked whether it is switching or no. |
| 6 | Camera | Camera is connected to raspberry pi3 using USB and it is tested using the in-built package in ROS.  |
| 7 | Lidar | It will be connected to raspberry pi3 using USB and power supply is provided and is tested using packages and launch flies. |
| 8 | Kinect | This is connected to laptop and tested using packages. |
| 9 | 12V Buzzer | Buzzer is connected to the battery and tested. |
| 10 | IMU(GY-87) | GY-80 module is connected to arduino and the appropriate code is dumped and then tested. |
| 11 | Arduino Pro Mini | Arduino Pro Mini is first connected to PC and code is dumped to check the serial communication by blinking LED. |
| 12 | Rotary encoders | Rotary encoder is connected to the wheel shaft and monitored the real time values using arduino. |
| 13 | Raspberry Pi3 shield | Using multimeter connectivity between GPIO pins and Shield pins are checked. |
| 14 | Li-Po battery(22.2 V and 7.4 V) | Battery is connected to components and checked for total discharge time. |

| Unit | |
|-------------------------------------|--------------------------------------------------------------------------------------|
| Actuation unit | Motor is connected to motor driver and power supply is provided through battery, appropriate code is dumped and tested. |
| Sensors unit | Ultrasonic sensors are connected to raspberry Pi3 and all the required libraries downloaded and readings are taken. IMU(GY-87) and rotary encoders are connected to arduino nano and appropriate code is dumped and readings of the sensors taken. |
| Additional modules | 1.Camera is connected to raspberry pi3 and appropriate algorithm is used and camera is tested. 2.Kinect is connected to laptop and appropriate package and launch file is used to test. |
| Switching circuit | 1.Connectivity between each pins from microcontroller and other terminals are checked using multi-meter. 2.Connect battery to the switching circuit and read the voltage readings in arduino GUI. 3.According to the voltage readings of the battery switching of relay is checked. 4.First battery is connected to the switching circuit, when the battery voltage is lower than the threshold the connectivity between the battery terminals and charger terminal are checked. |

>### Mechanical testing

###### 1.Chassis:
          Building the model in solidworks and carrying out stress test, drop test, buckle test using loads more that are 125% of the calculated payload.

####### 2.Motor-Shaft-wheel testing:
        The motor, the bearing housing, the shaft couplings, the wheels and the motor clamps are assembled and motor is made to run to drive the wheels to find errors in mechanism, assembly, alignment and manufacturing.

###### 3.Post manufacturing test:
* After the sheet metal is cut, all hole alignments and sheet bend angles are checked against the part drawings.
* After the chassis is welded together, it is loaded at the rated payload.

###### 4.Post assembly test:
  Bot is made to execute basic maneuvers (forward, reverse, left turn, right turn, attack angle test)
