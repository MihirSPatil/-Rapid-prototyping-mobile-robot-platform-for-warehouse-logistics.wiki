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
| 6 | Kinect |
| 7 | 12V Buzzer |
| 8 | IMU(GY-87) |
| 9 | Arduino Pro Mini |
| 10 | Rotary encoders |
| 11 | Raspberry Pi3 shield |
| 12 | Li-Po battery(22.2 V and 7.4 V) |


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
| 6 | Kinect | Communication with laptop and visual feedback. |
| 7 | 12V Buzzer | Audio |
| 8 | IMU(GY-87) | Module communicating properly with arduino and readings of accelerometer, gyroscope and barometer |
| 9 | Arduino Pro Mini | Serial communication by blinking LED. |
| 10 | Rotary encoders | Pose,velocity and Position feedback |
| 11 | Raspberry Pi3 shield | 1.Checking connectivity between each GPIO pin and shield pin  2.Connecting the sensor and reading the values |
| 12 | Li-Po battery(22.2 V and 7.4 V) | Voltage check, current check and total time of discharge |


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
| 6 | Kinect | This is connected to laptop and tested using packages. |
| 7 | 12V Buzzer | Buzzer is connected to the battery and tested. |
| 8 | IMU(GY-87) | GY-80 module is connected to arduino and the appropriate code is dumped and then tested. |
| 9 | Arduino Pro Mini | Arduino Pro Mini is first connected to PC and code is dumped to check the serial communication by blinking LED. |
| 10 | Rotary encoders | Rotary encoder is connected to the wheel shaft and monitored the real time values using arduino. |
| 11 | Raspberry Pi3 shield | Using multimeter connectivity between GPIO pins and Shield pins are checked. |
| 12 | Li-Po battery(22.2 V and 7.4 V) | Battery is connected to components and checked for total discharge time. |

| Unit | |
|-------------------------------------|--------------------------------------------------------------------------------------|
| Actuation unit | Motor is connected to motor driver and power supply is provided through battery, appropriate code is dumped and tested. |
| Sensors unit | Ultrasonic sensors are connected to raspberry Pi3 and all the required libraries downloaded and readings are taken. IMU(GY-87) and rotary encoders are connected to arduino nano and appropriate code is dumped and readings of the sensors taken. |
| Additional modules | 1.Camera is connected to raspberry pi3 and appropriate algorithm is used and camera is tested. 2.Kinect is connected to laptop and appropriate package and launch file is used to test. |
| Switching circuit | 1.Connectivity between each pins from microcontroller and other terminals are checked using multi-meter. 2.Connect battery to the switching circuit and read the voltage readings in arduino GUI. 3.According to the voltage readings of the battery switching of relay is checked. 4.First battery is connected to the switching circuit, when the battery voltage is lower than the threshold the connectivity between the battery terminals and charger terminal are checked. |

>### Mechanical testing

#### 1.Chassis:
Building the model in solidworks and carrying out stress test, drop test, buckle test using loads more that are 125% of the calculated payload.

#### 2.Motor-Shaft-wheel testing:
The motor, the bearing housing, the shaft couplings, the wheels and the motor clamps are assembled and motor is made to run to drive the wheels to find errors in mechanism, assembly, alignment and manufacturing.

#### 3.Post manufacturing test:
* After the sheet metal is cut, all hole alignments and sheet bend angles are checked against the part drawings.
* After the chassis is welded together, it is loaded at the rated payload.

#### 4.Post assembly test:
Bot is made to execute basic maneuvers (forward, reverse, left turn, right turn, attack angle test)

>### Software testing
* Creating an urdf file the model is simulated in Gazebo RVIZ.
* Many algorithms are developed and tested individually. Then all those are integrated and simulated in ROS using in-built packages.

>### System testing	
* After complete assembly of the bot, first it is tested indoor and checked whether it will satisfy the requirement. 
* Then it is tested outdoor and checked whether it can climb the specified attack angle.


>## Test Report

>### Component Testing
#### 1.Ultrasonic Sensor
All the ultrasonic sensors are tested as specified in the test method and required range is obtained.

#### 2.IMU(GY-87)
* GY-87 is tested as said in the test method. But in order to access HMC5883L we need to disable the I2C Master Mode and Sleep Mode, and enable I2C Bypass Mode. 
* Then the readings from MPU6050 and HMC5883L are successfully taken.

#### 3.Kinect

   

#### 4.Rotary Encoder
* Rotary encoder is connected to arduino and appropriate library is downloaded and basic code is dumped to arduino and tested.
* Then the encoder is connected to wheel shaft and ROS code is dumped to arduino and encoder readings are noted and verified successfully.

#### 5.Planetary Geared Motors
All four motors are connected to arduino as mentioned in the testing method and tested and the required features are tested successfully.

#### 6.MD30C DC Motor Driver
* Power supply is provided to motor driver and it is output is checked using multi-meter without connecting load.
* Then the motor is connected to driver and rotation of motor in both the direction is checked successfully. 

#### 7.Raspberry Pi
* Raspberry pi connected to the system and Raspbian is installed according to the guidelines. Then its communication with arduino is checked successfully by dumping some basic code.
* Then ROS installed on raspberry pi3 but several packages didn’t install properly.
* So, Raspbian uninstalled and Ubuntu mate is installed. Then ROS installed successfully on raspberry pi3 and its communication also checked successfully.
    
#### 8.Arduino Mega
It is connected to PC and the basic code is dumped. Then its serial communication is checked successfully.

#### 9.Raspberry Pi shield
The shield is successfully tested according to the method specified in the testing method. 

#### 10.Li-Po Battery
* Battery voltage is checked using voltage sensor before connecting to any components.
* Then battery is connected to the components and checked for the total discharge time.

#### 11.Switching circuit
All the criteria of the switching circuit is successfully tested according to the method specified in the testing method.


>### Actuation Unit
* Motor is connected to motor driver.
* Then driver is connected to arduino and the ROS code dumped to arduino.
* Then all connections are checked and power supply is provided to motor driver.
* Then Motor is tested successfully for the given speed and direction.

>### Sensor Unit
* Sensors(GY-87 and Encoders) were connected to arduino and checked their connections first. 
* Then ROS code is dumped and the readings of the sensors are noted and the interface between the sensors is verified successfully. 


>### Mechanical Testing

#### 1.Chassis:
* The model is built in solidworks and the stress test is carried out for 85 kg payload which is 125% of the given payload.
* The result of this test is matching with the required specification.

#### 2.Motor-Shaft-wheel testing:
After the assembly of Motor,Shaft and wheels their alignment were Successfully checked by the rotating a wheel.

#### 3.Post manufacturing test:
* After the sheet metal is cut their hole alignment and bending radius are checked against the drawing.
* After welding of the cut pieces of sheet metal again the hole alignment is checked for any variations.
* There was small misalignment which was causing problem for fixing shaft.
* This problem was solved by adding more washers to the flange bearings.


>### Software Testing

* Model is created in Gazebo and successfully simulated.
* Algorithm for individual unit (actuation unit and sensor unit) is developed and tested successfully.
* Then all algorithms integrated and tested using hardware. Then simulated using ROS in-built packages.

>### System Testing
After the complete assembly of the bot first it is tested indoor against required specifications and then it is tested outdoor successfully.








