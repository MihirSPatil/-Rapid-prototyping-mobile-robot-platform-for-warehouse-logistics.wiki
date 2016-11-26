

>### Design for Manufacturability

![dfm](https://cloud.githubusercontent.com/assets/22140959/20586815/cb6ec1fa-b22d-11e6-946e-f37a75c80c47.png)

* Above analysis shows that the frame can be easily manufactured.


>### Design for Assembly

The product is designed in such a way that it has a minimum number of components. This is to enable the easy assemble and disassembly of the product.


<div class="page-break"></div>


>### Design for maintainability

* Product design uses external weather proof materials so no problems like rusting of the bot etc will not occur.
* The electronics are placed and held securely at their respective places by their respective holders.
* The wires have been separated as power signals and arranged accordingly to ensure minimum noise and allow easy access to the components.
* A wide opening has been provided to allow easy access to all internal components.
* The electronics have been given protection from environmental elements having minimum opening on the body.

>### Design for serviceability

* By making the entire software, hardware and electronics does as open source, we have ensured that the product can be easily serviced by anyone with a basic understanding of robotics.
* There are several software checks and fault indicators which indicate the nature of errors encountered, these will then be posted on an online forum, where in the developers can guide them in the correct direction. Hence ensure efficient and low cost serviceability for the product.


>### Design for reliability

FMEA (Failure mode effects analysis)

| Components | Cause for failure |
|------------------------|------------------------------------------------------------------------------|
| Ultrasonic sensors(HCSR04) | 1. Improper connection of wires.  2. Sensitivity of the sensor reduces.|
| Battery | If battery drained out(i.e, no charge) |
| Raspberry Pi3 | 1. Inadequate power supply.  2.Incorrect cabling. |
| Motor | 1. Inadequate power supply.  2. Improper wire connections. |
| Motor Driver(T-Rex DAGU) | 1. Inadequate power supply.  2. If there is no proper communication. |

The product is built in such a way that if any one of the above mentioned failure occurs user can easily identify and rectify it and can also replace the component if required.  

The design is carefully built for easy manufacturing and also to sustain required load. The load is equally distributed on the base of the system in order to avoid the bot imbalance due to concentration of the load.
