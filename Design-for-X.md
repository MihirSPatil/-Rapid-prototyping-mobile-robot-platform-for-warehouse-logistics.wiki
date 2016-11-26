>## Design for X

>### Design for Manufacture-ability 

![top plate](https://cloud.githubusercontent.com/assets/22185827/20637691/7a182ca4-b3b5-11e6-9106-e81d39dffe4a.png)
![base plate](https://cloud.githubusercontent.com/assets/22185827/20637695/7a1e70aa-b3b5-11e6-9711-599f890cc781.png)
![front_back panels](https://cloud.githubusercontent.com/assets/22185827/20637697/7a4c507e-b3b5-11e6-9803-49894218e07b.png)
![peripheral panel base](https://cloud.githubusercontent.com/assets/22185827/20637701/7a55215e-b3b5-11e6-9bee-700f8e82460a.png)
![side plates](https://cloud.githubusercontent.com/assets/22185827/20637702/7a58725a-b3b5-11e6-869a-7b6a90871e0b.png)
 * Above analysis show error at the edges which are in the above designs sharp.This is due to the analysis being only for machining.However the parts are being manufactured from sheet metals and can be cut in the appropriate shapes.

![wheel shaft 2](https://cloud.githubusercontent.com/assets/22185827/20637692/7a1a8ce2-b3b5-11e6-91be-5758c3e48bca.png)
* Above analysis shows inaccessible part error.The flange part is to be welded onto the shaft and not machined.So this error can be rectified.
 
![wheel shaft support 1](https://cloud.githubusercontent.com/assets/22185827/20637693/7a1ccd36-b3b5-11e6-8e58-7a8874991d7c.png)
![wheel shaft support 2](https://cloud.githubusercontent.com/assets/22185827/20637694/7a1e50b6-b3b5-11e6-8c07-9cf52cffacbf.png)
![motor shaft coupler](https://cloud.githubusercontent.com/assets/22185827/20637698/7a4e67e2-b3b5-11e6-9d0b-3350e6cdaf74.png)
![motor shaft](https://cloud.githubusercontent.com/assets/22185827/20637700/7a5523b6-b3b5-11e6-8d32-4f3e3d146fdc.png)
* In the above analysis we can see a hole diameter issue.The diameters used are not of standard sizes.However the parts are to be outsourced.This error will be resolved.
![frame](https://cloud.githubusercontent.com/assets/22185827/20637696/7a209fa6-b3b5-11https://cloud.githubusercontent.com/assets/22185827/20637693/7a1ccd36-b3b5-11e6-8e58-7a8874991d7c.pnge6-9e84-3263420dd80d.png)
* Above analysis shows that the frame has issues in diameter sizes and the cut angles.This is however not a problem as the frame is going to me manufactured manually, thus human dexterity resolves toe error.

![motor shaft hold](https://cloud.githubusercontent.com/assets/22185827/20637699/7a4e8178-b3b5-11e6-8176-8a5aaa0e924a.png)
* Above analysis shows no error.







>### Design for Assembly

The product is designed in such a way that it has a minimum number of components. This is to enable the easy assemble and disassembly of the product.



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




