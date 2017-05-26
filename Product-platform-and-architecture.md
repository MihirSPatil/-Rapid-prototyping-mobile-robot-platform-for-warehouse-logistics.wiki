# Product Architecture

![product_architecture_13](https://cloud.githubusercontent.com/assets/22573806/19713254/23608066-9b62-11e6-8ad8-fa09e01d42ca.png)
                                         fig.1

**The Product Architecture  is based on a Hybrid robotic paradigm, which incorporates the best concepts of both the Hierarchical as well  as the Reactance robotic paradigms. As it eliminates problems such as system lag and prevents the lock-down of resources during operation, it proves to be the best fit for our envisioned product.**

<div class="page-break"></div>

>1. **The robot first plans (deliberates) how to best decompose a task into subtasks (also called “mission planning”) and then what are the suitable behaviours to accomplish each subtask.**

>2. **Then the behaviours starts executing as per the Reactive Paradigm.**

>3. **Sensing organization is also a mixture of Hierarchical and Reactive styles; sensor data gets routed to each behaviour that needs that sensor, but is also available to the planner for construction of a task-oriented global world model.**

![Hybrid_paradigm](https://cloud.githubusercontent.com/assets/22124761/20255609/f411c5ca-aa63-11e6-88ae-8a2bd9dc7a55.png)
fig.2
# Product Platform
## [ROS] (http://www.ros.org/about-ros/)
>ROS is an open-source, meta-operating system for your robot. It provides the services you would expect from an operating system, including hardware abstraction, low-level device control, implementation of commonly-used functionality, message-passing between processes, and package management.
