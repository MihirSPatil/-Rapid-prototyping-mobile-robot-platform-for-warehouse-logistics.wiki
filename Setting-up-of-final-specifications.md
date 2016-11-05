* ## Final Specifications

>### Electronic Specifications:


**Ultrasonic Sensor:**

|Parameters|Values|Units|
|----------|------|-----|
|Operating Voltage|5|V|
|Current|30-35|mA|
|Range|0.2-3|m|
|No. of I/O pins|1|

**IMU:**

|Parameters|Values|Units|
|----------|------|-----|
|Operating Voltage|3-5|V|
|Communication|I2C|
|Gyro|3 Axis|
|Accelerometer|3 Axis|
|Magnetic Field Sensor|3 Axis|
|No. of I/O pins|4|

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

|Parameters|Values|Units|
|----------|------|-----|
|No. of Channels|2|
|Voltage| 6-30 | V |
|Average Current per motor| 18 | A |
|Stall Current per motor| 40 | A |
|Communication| USB, Bluetooth, I2c |
|Reverse voltage protection|yes|
|No. of I/O pins|8|
**Wheel Encoder: If required**

|Parameters|Values|Units|
|----------|------|-----|
|No. of Sensors|4|
|Operational Voltage|3-5|V|
|[Resolution](http://www.ni.com/tutorial/7109/en/)|3.6|degree|
|No. of pins|4|

**Battery Sensors:**

Voltage sensor:

Current sensor:

|Parameters|Values|Units|
|----------|------|-----|
|Measuring Current Range|-50 to 50|A|
|Continuous Operational Voltage|5|V|
|Peak Voltage|upto 500|V|
|Sensitivity|100|mV/A|
|No. of pins|3|


**Indicators:**

Buzzer:

|Parameters|Values|Units|
|----------|------|-----|
|Decibels |100|dB|
|Voltage|12|V|
|Current|15|mA|
|No. of pins|2|

**Safety:**

Emergency Switch: **24 V & 12 V**

Emergency Stop: **Software**

PolyFuse 5 Amps

>###Mechanical Specifications:


|Parameters|Values|Units|
|----------|------|-----|
|Dimensions|
|Weight|
|Payload|
|Clearance|
|Angle of Inclination|15|degree|
|Wheel Radius|127|mm|
|Axial Shaft Radius|
|Axial Shaft Length|
|Timer Pulley Radius|
|Driver Shaft Radius|
|Length of Timer Belt|
|Distance b/w Two Axial Shafts|
|Distance b/w Driver Shaft & Driven Shaft|

>###Battery:


|Parameters|Values|Units|
|----------|------|-----|
|Voltage| 22.2 |V|
|Discharge current| 66 |A|
|No. of Cells| 6 |
|Battery Capacity| 2200 | mAh |
|Discharge Rate| 30C |
|Weight of battery| 371 | grams |

>##Single Board Computer Comparison :


|Parameters|Raspberry Pi 3|Orange Pi Plus|ODROID C2|
|-----|-----|----|-----|
|GPIOs|40||40+7|
|Communication Protocols|I2C,UART,WI-FI,BLE,SPI,USB||I2C,UART,SPI,USB|
|USB Ports|4||4|
|Processor Speed|1.2Ghz||2Ghz|
|Base Architecture|64-bit||64-bit|
|RAM|1Gb||2Gb|
|On-Board Storage||||
|Voltage Required|5V||5v|
|Current Required||||
|ROS Version Compatibility||||
|Developer Community Support|Large|Small|Small|
|Size||||
|Cost|Rs. 2690||Rs.4000|
|Weight||||
|Lead Time|10 days||14 days|
|Performance charts||||
####References :
* [http://www.lilliputuk.com/news/Latest-News/raspberry-pi-3-vs-odroid-c2/](http://www.lilliputuk.com/news/Latest-News/raspberry-pi-3-vs-odroid-c2/)
* [http://www.jeffgeerling.com/blog/2016/review-odroid-c2-compared-raspberry-pi-3-and-orange-pi-plus](http://www.jeffgeerling.com/blog/2016/review-odroid-c2-compared-raspberry-pi-3-and-orange-pi-plus)
* [http://wiki.ros.org/jade/Installation/UbuntuARM](http://wiki.ros.org/jade/Installation/UbuntuARM)
* [http://www.cnx-software.com/2016/04/02/low-cost-development-boards-linux-benchmarks-raspberry-pi-vs-banana-pi-vs-orange-pi-vs-odroid/](http://www.cnx-software.com/2016/04/02/low-cost-development-boards-linux-benchmarks-raspberry-pi-vs-banana-pi-vs-orange-pi-vs-odroid/)