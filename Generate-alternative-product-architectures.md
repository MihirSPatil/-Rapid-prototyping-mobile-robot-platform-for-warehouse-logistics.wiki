>## Hierarchical Architecture

![hierarchical architecture](https://cloud.githubusercontent.com/assets/22140959/19556996/661123be-96e1-11e6-957a-da5c11aaa847.png)

>* The robot operates in a top-down fashion, heavy on planning.

>* The robot senses the world, plans the next action, acts; at each step the robot explicitly plans the next move.

>* All the sensing data tends to be gathered into one global world model.

**The problem is that, while the robot is constructing its model and deliberating about what to do next, the world is likely to change. So these robots exhibit the odd behaviour that they will look (acquire data, often in the form of one or more camera images), process and plan, and then (often after a considerable delay) they will lurch into action for a couple of steps before beginning the cycle all over again.**



>## Reactive Architecture


![architecture 2](https://cloud.githubusercontent.com/assets/22140959/19616707/faf0188a-9837-11e6-8494-e13ebbd5b7d0.png)

>* Sense-act type of organization.

>* The robot has multiple instances of Sense-Act couplings.

>* These couplings are concurrent processes, called behaviours, which take the local sensing data and compute the best action to take independently of what the other processes are doing.

>* The robot will do a combination of behaviours.

**In this paradigm there is the potential for contention over the effectors. Hence this often needs to lock-down of resources, which in turn leads to stalling of the system.**


### Conclusion:
>* Due to the constraints found in the Hierarchical and Reactive architecture, the Hybrid paradigm has been selected as it eliminates these constraints.  

