# Product Architecture

![product_architecture_13](https://cloud.githubusercontent.com/assets/22573806/19713254/23608066-9b62-11e6-8ad8-fa09e01d42ca.png)

**The Product Architecture  is based on a Hybrid robotic paradigm, which incorporates the best concepts of both the Hierarchical as well  as the Reactance robotic paradigms. As it eliminates problems such as system lag and prevents the lock-down of resources during operation, it proves to be the best fit for our envisioned product.**

**The robot first plans (deliberates) how to best decompose a task into subtasks (also called “mission planning”) and then what are the suitable behaviours to accomplish each subtask.**
*** Then the behaviours starts executing as per the Reactive Paradigm.**
*** Sensing organization is also a mixture of Hierarchical and Reactive styles; sensor data gets routed to each behaviour that needs that sensor, but is also available to the planner for construction of a task-oriented global world model.**

[[Image:Hybrid.png|frame|none|Hybrid Deliberate/Reactive Paradigm schema]]


# Product Platform
## [ROS] (http://www.ros.org/about-ros/)
>ROS is an open-source, meta-operating system for your robot. It provides the services you would expect from an operating system, including hardware abstraction, low-level device control, implementation of commonly-used functionality, message-passing between processes, and package management.

