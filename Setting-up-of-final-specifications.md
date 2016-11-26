
## Final Specifications

>### Electronic Specifications:


**Ultrasonic Sensor:**
 >HCSR04

|Parameters|Values|Units|
|----------|------|-----|
|Operating Voltage|5|V|
|Current|30-35|mA|
|Range|0.2-3|m|
|No. of I/O pins|2|

**IMU:**
>GY-80

|Parameters|Values|Units|
|----------|------|-----|
|Operating Voltage|3-5|V|
|Communication|I2C|
|Gyroscope|3 Axis| rad/sec |
|Accelerometer|3 Axis| m/sec^2 |
|Magnetometer|3 Axis|- |
|No. of I/O pins|4|

<div class="page-break"></div>

**Motor:**


|Parameters|Values|Units|
|----------|------|-----|
|Rated Torque|255|Kg-cm|
|Rated speed|94|rpm|
|No load speed|108|rpm|
|Gearbox breaking torque|200|Kg-cm|
|Voltage|18|VDC|
|NO load current|2.7|Amps|
|Rated current|18.7|Amps|
|Power|250|W|
|Stall current|130|Amps|

**Motor Driver:**
>T-Rex DAGU

|Parameters|Values|Units|
|----------|------|-----|
|No. of Channels|2|
|Voltage| 6-30 | V |
|Average Current per motor| 18 | A |
|Stall Current per motor| 40 | A |
|Communication| USB, Bluetooth, I2C |
|Reverse voltage protection|yes|
|No. of I/O pins|6|

<div class="page-break"></div>

**Rotary 24-Pluse Encoder**

|Parameters|Values|Units|
|----------|------|-----|
|No. of Sensors|4|
|Operational Voltage|3-5|V|
|No. of pins|3|


**Buzzer:**

|Parameters|Values|Units|
|----------|------|-----|
|Decibels |100|dB|
|Voltage|12|V|
|Current|15|mA|
|No. of pins|2|

**Safety:**

* Emergency Switch: 24 v & 12 v & 5 v

* Emergency Stop:
   * >Software


>### Mechanical Specifications:


|Parameters|Values|Units|
|----------|------|-----|
|Dimensions||mm x mm x mm
|Weight|32|kg|
|Payload|20|kg|
|Clearance|60|mm|
|Angle of Inclination|15|degree|

|Parameters|Values|Units|
|----------|------|-----|
|Wheel Radius|127|mm|
|Wheel Shaft Diameter|20|mm|
|Coupling Shaft Diameter|12|mm|
|Wheel Shaft Length||mm|
|Wheel Timer Pulley Outer Diameter|83|mm|
|Motor Timer Pulley Outer Diameter|32|mm|
|Motor Shaft Diameter|8|mm|
|Length of Timer Belt||mm|
|Distance b/w Driver Shaft & Driven Shaft||mm|

### Battery:
 >[**Type: Li-Po**](https://goo.gl/RL0VQk)


|Parameters|Values|Units|
|----------|------|-----|
|Voltage| 22.2 |V|
|Discharge current| 66 |A|
|No. of Cells| 6 |
|Battery Capacity| 2200 | mAh |
|Discharge Rate| 30C |
|Weight of battery| 371 | grams |


<div class="page-break"></div>

### Battery Charger:
 >[SKYRC E6 AC LITHIUM POLYMER BATTERY PACK CHARGER](https://goo.gl/jR4VRa)

|Parameters|Values|Units|
|----------|------|-----|
|AC Input Voltage| 100-240|V|
|Output Power| 50 |W|
|No. of Cells| 6 |
|Charging Current (Selected by Switch)| 1,2,4,5| A |
|Current Drain for Balancing| 200 | mA |
|Balancing Indicator| 6 LEDs |
|Charging Status| 1 LED |
|Dimension|82.7 x 140.5 x 45.7|mm|
|Weight|310|grams

### Required Number Of Pins

|Slno| Components | Number of pins per unit | unit | Total number of pins |
|------|------------------------|-------------|------------|------------|
|1.| Ultrasonic Sensor(HCSR04) | 2 | 4| 8 |
|2.| IMU(GY-80 module) | 4 | 1 | 4 |
|3.| T-Rex DAGU |2|1|2|
|4.| Rotary 24-Pluse encoder | 2 | 4 | 8 |
|5.| Voltage Sensor | 1 | 1 | 1 |
|6.| Buzzer | 1 | 1 | 1 |
|7.| Switching circuit | 3 | 1 | 3 |
|8.| Current sensor | 1 | 1 | 1 |
|TOTAL| | | | 24 |



>## Single Board Computer Comparison :


|Parameters|Raspberry Pi 3|Orange Pi Plus|ODROID C2|
|-----|-----|----|-----|
|GPIOs|40|40|40+7|
|Operating System*| Ubuntu 14.04/16.04,Raspbian|Ubuntu 14.04,Raspbian| Ubuntu 16.04,Android 5.0|
|Communication Protocols|I2C,UART,WI-FI,BLE,SPI,USB,ETHERNET|I2C,UART,WI-FI,BLE,SPI,USB,ETHERNET|ETHERNET,I2C,UART,SPI,USB|
|USB Ports|4|4|4|
|Processor Speed|1.2 Ghz|1.6 Ghz|2 Ghz|
|Base Architecture|64-bit|64-bit|64-bit|
|RAM|1 Gb|1 Gb|2 Gb|
|On-Board Storage|None|8 Gb|None|
|Voltage Required|5 v|5 v|5 v|
|Current Required|.8 ~ 2 A|.6 ~ 2 A|.5 ~ 2 A|
|ROS Version Compatibility|Kinetic,Jade,Turtle|Jade|Jade|
|Developer Community Support|Large|Small|Small|
|Size|85.6mm X 56.5mm|108mm X 60mm||
|Cost|Rs. 2690|Rs.2829|Rs.4000|
|Weight|50g|45g|40g|

|Parameters|Raspberry Pi 3|Orange Pi Plus|ODROID C2|
|-----|-----|----|-----|
|Lead Time|10 days|12 days|14 days|

**Compatible with respective ROS Version.**


> **The Raspberry Pi 3 was the selected Controller for this project. Although it has a lower processing speed than it's competitors, keeping in mind the requirements such as connectivity, cost, lead time, supporting community
as well as compatibility with ROS, the Raspberry Pi 3 proves to be a better choice than the competitors.**

### References :
* [http://www.lilliputuk.com/news/Latest-News/raspberry-pi-3-vs-odroid-c2/](http://www.lilliputuk.com/news/Latest-News/raspberry-pi-3-vs-odroid-c2/)
* [http://www.jeffgeerling.com/blog/2016/review-odroid-c2-compared-raspberry-pi-3-and-orange-pi-plus](http://www.jeffgeerling.com/blog/2016/review-odroid-c2-compared-raspberry-pi-3-and-orange-pi-plus)
* [http://wiki.ros.org/jade/Installation/UbuntuARM](http://wiki.ros.org/jade/Installation/UbuntuARM)
* [http://www.cnx-software.com/2016/04/02/low-cost-development-boards-linux-benchmarks-raspberry-pi-vs-banana-pi-vs-orange-pi-vs-odroid/](http://www.cnx-software.com/2016/04/02/low-cost-development-boards-linux-benchmarks-raspberry-pi-vs-banana-pi-vs-orange-pi-vs-odroid/)
