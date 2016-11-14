>## Hierarchical Architecture

![hierarchical architecture](https://cloud.githubusercontent.com/assets/22140959/19556996/661123be-96e1-11e6-957a-da5c11aaa847.png)


>## Reactive Architecture


![architecture 2](https://cloud.githubusercontent.com/assets/22140959/19616707/faf0188a-9837-11e6-8494-e13ebbd5b7d0.png)

### Hierarchical Architecture:
>* The robot operates in a top-down fashion, heavy on planning.

>* The robot senses the world, plans the next action, acts; at each step the robot explicitly plans the next move.

>* All the sensing data tends to be gathered into one global world model.

**The problem is that, while the robot is constructing its model and deliberating about what to do next, the world is likely to change. So these robots exhibit the odd behaviour that they will look (acquire data, often in the form of one or more camera images), process and plan, and then (often after a considerable delay) they will lurch into action for a couple of steps before beginning the cycle all over again.**

