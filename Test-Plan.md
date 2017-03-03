>## Test Plan

### Introduction
The purpose of this document is to provide the information about the test approach for the Rapid Prototyping Platform For Mobile Robotics. This includes components/software that should to be tested, test methodologies, resources required.

#### Objectives:
* To identify the components/software that should be tested
* To identify the criteria of components/software that should be tested
* To ensure all the components, modules and the system work as intended

#### References:
* Test plan template IEEE-829
* Master test plan

### Test Items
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

### Features To Be Tested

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
