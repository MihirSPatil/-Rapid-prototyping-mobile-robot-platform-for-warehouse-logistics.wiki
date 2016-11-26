# Software

> #### 1.Robot operating system(ROS)

The Robot Operating System (ROS) is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robotic platforms.


**Communications Infrastructure:**

At the lowest level, ROS offers a message passing interface that provides inter-process communication and is commonly referred to as a middleware.

**The ROS middleware provides these facilities:**

- publish/subscribe anonymous message passing

- recording and playback of messages

- request/response remote procedure calls

- distributed parameter system

**Robot-Specific Features:**

In addition to the core middleware components, ROS provides common robot-specific libraries and tools that will get your robot up and running quickly.

**Here are just a few of the robot-specific capabilities that ROS provides:**

- Standard Message Definitions for Robots

- Robot Geometry Library

- Robot Description Language

- Preemptable Remote Procedure Calls

- Diagnostics

- Pose Estimation

- Localization

- Mapping

- Navigation


<div class="page-break"></div>

**Integration with other libraries:**

ROS provides seamless integration with following libraries

1. Gazebo

2. OpenCV

3. Point cloud library

4. MoveIt

5. ROS industrial.

> #### 2 MRDS

Microsoft Robotics Developer Studio is a new project supporting the development of multi - robot systems. It is a powerful tool, through the use of modern communication technologies and simulation environment based on NVIDIA PhysX technology Buckhaults (2009). The MRDS supports building multi - robot systems. In addition, MRDS offers easy HMI design for web browsers.

> #### 3 CoRoBa

Architecture CoRoBa (Controlling Robots with CORBA) is organizing a mobile robot control system or a multi - robot system into three basic types of modules: SENSOR, PROCESSOR, ACTUATOR, where SENSOR is responsible for collecting data from the sensors, PROCESSOR makes logical operations, and the ACTUATOR controls the effectors. Additionally CoRoBa architecture defines mechanisms for sleep, wake and remote on / off data components. CORBA is independent from programming language or operating system Colon (2006).

# Hardware

> #### Single-Board Computer

A single-board computer (SBC) is a complete computer built on a single circuit board, with microprocessor(s), memory, input/output (I/O) and other features required of a functional computer. Single-board computers were made as demonstration or development systems, for educational systems, or for use as embedded computer controllers. Many types of home computer or portable computer integrated all their functions onto a single printed circuit board.


<div class="page-break"></div>

**Variety of Single-board computers are:**

> #### 1 Orange Pi PC

It's an open-source single-board computer. It can run Android 4.4, Ubuntu, Debian, Rasberry Pi Image, as well as the Banana Pi Image. It uses the AllWinner H3 SoC, and has 1GB DDR3 SDRAM.

> #### 2 Intel joule

Intel Joule is a high performance system-on-module (SOM) in a tiny, low-power package thus making it ideal for computer vision, robotics, drones, industrial IoT, VR, AR, micro-servers and other applications that require high-end edge computing.

> #### 3 Intel NUC

Next Unit of Computing (NUC) is a small-form-factor personal computer designed by Intel. Its first generation is based on the Sandy Bridge Celeron CPU. Its second-generation central processing unit (CPU) is based on the Ivy Bridge Core i3 and Core i5 processors.

> #### 4 Raspberry pi

The Raspberry Pi is a series of credit card-sized single-board computers developed in the United Kingdom by the Raspberry Pi Foundation to promote the teaching of basic computer science in schools and developing countries.

> #### 5 Wand-board

The Wandboard is a low cost board based on the i.MX6 multicore ARM Cortex-A9 family of processors. In consists of a core module based on the EDM standard and a simple to extend baseboard.


<div class="page-break"></div>

## System On Chip(SOC):

> #### 1.NVIDIA Tegra Apalis:

Apalis is a Computer on Module architecture that aims at seamlessly complementing the existing Colibri ARM family. Apalis comes with a wide range of new and exciting features, ensuring customers can develop the most advanced, robust products with minimum overhead and risk. Apalis supports a wide variety of industry standard interfaces, while at the same time providing advanced multimedia and high speed connectivity making it suitable for an almost unlimited number of applications.

> #### 2.NVIDIA Tegra Colibri:

The Colibri ARM Family consists of SODIMM sized Computer on Modules. The family offers miniaturized modules based on NVIDIA® Tegra™, NXP®/Freescale Vybrid™, NXP®/Freescale i.MX 6, NXP®/Freescale i.MX 7 and Marvell® PXA™ SoCs. All these modules are pin-compatible, and thus ensures scalability of the application developed on them. The Colibri family delivers cost-performance optimized designs. An extensive range of Colibri compatible Carrier Boards and Accessories, such as LVDS Converters and Displays,are also available for easy product development based on Colibri ARM Family modules. Windows Embedded Compact, Embedded Linux and Android support is available for these modules.

## Motherboard

> #### Mini ITX Motherboard:

Mini-ITX is a low-power motherboard, developed by VIA Technologies in 2001\. They are commonly used in small-configured computer systems. Mini-ITX boards can often be used in cases designed for ATX, micro-ATX and other ATX variants if desired.

<div class="page-break"></div>

# Wheel control mechanism

> #### Skid steer drive:

Skid steering is a driving mechanism implemented on vehicles with either tracks or wheels which uses differential drive concept.This method engages one side of the wheels and turning is done by generating differential velocity at opposite side of a vehicle as the wheels in the vehicle are non-steerable.In differentially driven robot, there is a castor which balances the robot and in Skid Steer drive, the castor is replaced with two driving wheels. Suppose robot need to turn left; then the right wheels are driven forward and the left wheels are driven backward until the robot turns right. If the drive continues in the same way, then the robot will have 360° turn with almost 0 radius. Suppose if there are four wheels attached on each side, then the front and rear wheels rotate more and the center wheels almost skid to turn. Thus the name Skid steer.

# Communication Protocols

> #### 1. USB

USB (Universal Serial Bus) , is an industry standard developed in the mid-1990s that defines the cables, connectors and communications protocols used in a bus for connection, communication, and power supply between computers and electronic devices.USB has effectively replaced a variety of earlier interfaces, such as parallel ports, as well as separate power chargers for portable devices.

> #### 2.Ethernet

Ethernet is a broadcast protocol.
- Any signal can be received by all hosts.
- Switching enables individual hosts to communicate.
Systems communicating over Ethernet divide a stream of data into shorter pieces called frames. Each frame contains source and destination addresses, and error-checking data so that damaged frames can be detected and discarded; most often, higher-layer protocols trigger retransmission of lost frames.

> #### 3.Wi-Fi

Wi-Fi or WiFi is a local area wireless computer networking technology that allows electronic devices to connect to the network, mainly using the 2.4 gigahertz (12 cm) UHF and 5 gigahertz (6 cm) SHF ISM radio bands.
