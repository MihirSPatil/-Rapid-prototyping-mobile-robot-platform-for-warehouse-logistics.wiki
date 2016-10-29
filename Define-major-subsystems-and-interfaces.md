# Sub-Systems
## Control Unit
>Information subsystem of UGV robot consists
of Single Board computer.There is one CPU 1.2GHz quad-cord processor responsible
for application intensive processing like 2-D mapping, SLAM, overall supervisory control of the robot.
>Middle control level consists of one BCM2837 and BCM43438 wireless combo chip 
responsible for communication with operator. Operator-robot
communication could be through Ethernet cable or wireless.

>Lowest, as SBC has 40 GPIO pins which can control the communication with motor drivers of
traction wheels, acquisition and processing of sensors data
and battery energy status checking (Aruino may also be used for these processes).

## Actuation Unit
>There are traction actuators and system status indicators, bot of which are part of Actuation Sub-System.
This sub-system consists of two motors with minimum 250 Watt connected to timer pulley which will drive two wheels per motor on the bases of skid steer drive system. 
Maximum robot speed is about 0.8 m/s.

>For robot navigation, path planning and obstacle avoidance
is required information about robot state or robot relative
state change in environment. Determination of robot state,
in this case position and orientation is performed using
odometry information based on robot wheels revolutions. 

## Sensor Unit
>Mobile robot Sensor Sub-System consists of IMU which is used for pose and heading of the robot and wheel encoders are used for odometry. As robot should have collision free motion in the environment Ultra-Sonic sensors are the effective tool to achieve this. Battery level indicators will be helpful to indicate when the robot should be charged.

## Energy Unit
>Energetically subsystem ensures enough energy for mobile
robot operation. It is build from LI-PO or Lead Acid batteries. The output characteristics
are 24V/18Ah & 12v/8Ah. Because of various voltage levels requirements there are used converters to 12V/4A
and 5V/1-2.5A.

![aero_prealpha](https://cloud.githubusercontent.com/assets/22185876/19829132/c9fef088-9df6-11e6-895d-8785cd3cba6b.jpg)

