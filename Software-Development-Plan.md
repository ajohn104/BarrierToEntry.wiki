#Software Development Plan

##Table of Contents

  * **4.1 Plan Introduction**
     - 4.1.1 Project Deliverables
  * **4.2 Project Resources**
     - 4.2.1 Hardware Resources
     - 4.2.2 Software Resources
  * **4.3 Project Organization**
  * **4.4 Project Schedule**
     - 4.4.1 PERT / GANT Chart
     - 4.4.2 Task / Resource Table
     - 4.4.3 Class Schedule (optional)

##4.1 Plan Introduction
This Software Development Plan provides the details of the planned development for Barrier to Entry. Barrier to Entry is a first person virtual reality game that requires both head and hand tracking peripherals in order to control the in-game character. The game is a player vs computer fighting simulator, with one-to-one control mapping for hand placement.

The primary justification for the creation of such a game is due to the uniqueness of the implementation of the concept at this time. Although the concept is not new, the idea has yet to be implemented in conjuction with VR as well as with the use of a positional, rather than gesture-based, tracking system. This provides a more precise, accurate, and immediate experience for the user.

Barrier to Entry's development plan consists of four parts. The first stage of development consists of a conversion to physics-based weapon control system. The second stage is when all of the in-match features (aside from sound design) are added. The third stage is the inclusion of configuration tools for user-specific settings. The fourth stage is the production of interactive features and feedback to the user. Deliverables will include these parts of the product, as well as subsequent bug testing and fine tuning before the final release.

<table cellpadding=10>
    <tr>
        <td align="justify"><strong>Item</strong></td>
        <td align="justify"><strong>Description</strong></td>
        <td align="justify"><strong>Delivery Week</strong></td>
    </tr>
    <tr>
        <td>Physics</td>
        <td>Physical control mapping & manipulation</td>
        <td>Week 10</td>
    </tr>
    <tr>
        <td>Gameplay</td>
        <td>Primary game features during a match</td>
        <td>Week 13</td>
    </tr>
    <tr>
        <td>Configuration</td>
        <td>User-dependent settings & alpha release</td>
        <td>Week 14</td>
    </tr>
    <tr>
        <td>Interaction Design</td>
        <td>Improvements to interactivity/feedback & beta release</td>
        <td>Week 15</td>
    </tr>
<tr>
        <td>Final Release</td>
        <td>Completion and Delivery of Barrier to Entry</td>
        <td>Week 17</td>
    </tr>
</table>

###4.1.1 Project Deliverables

* **Physics**
     - Completion by Week 10
     - Physics-based weapon movement
     - Collision physics for weapons

* **Gameplay**
     - Completion by Week 13
     - Semi-competent ai
     - Psuedo-event-driven blocking
     - Secondary powers for other hand

* **Configuration**
     - Completion by Week 14 (Alpha Release)
     - Configurations (dominant hand, arm length, height? <-- maybe, weapon rotation offset <-- maybe )
     - (Optionally, if ahead of schedule) Two-handed capabilities for user

* **Interaction Design**
     - Completion by Week 15 (Beta Release)
     - Level design (semi-optional, simple level needed at very least)
     - GUI design
     - Sound design

* **Final Release**
     - Completion by Week 17
     - Bug testing
     - VR fine-tuning
     - Final, polished release under [releases](https://github.com/ajohn104/BarrierToEntry/releases)

## 4.2 Project Resources
In this section, the necessary resources to complete Barrier to Entry will be discussed, including the necessary hardware requirements for development and the end-user. It will also briefly touch on the software requirements for both development and the user. Keep in mind that these are minimum requirements for final delivery of the software, and can be subject to change as the development cycle progresses.
### 4.2.1 Hardware Resources
#### 4.2.1.1 Development
The hardware requirements for Development are the same as those of User.
#### 4.2.1.1 User

      Category           Requirement
      ----------------   -----------------
      Processor          Intel i5-4590 equivalent or greater
      Hard Drive Space   3GB or more
      RAM                8GB or more
      GPU                NVIDIA GTX 970 / AMD 290 equivalent or greater
      Display            Oculus DK2 or later model
      Sound Card         Optional
      Peripheral         Razer Hydra by Sixense

### 4.2.2 Software Resources
#### 4.2.2.1 Development
The game can be developed on any operating system (OS), however the only recommended OS is Windows 8. All requirements from User are shared by Development, and will be listed in User only.

      Category          Requirement
      ----------------  -----------------
      Oculus Runtime    PC Runtime for Windows v0.8.0.0-beta
      Unity Editor      Unity 5.2.2f1

#### 4.2.2.2 End-User
Unlike Development, the only supported OS is Windows 8, due to the supported platforms of the Oculus Rift.

      Category          Requirement
      ----------------  -----------------
      Oculus Runtime    PC Runtime for Windows v0.8.0.0-beta

## 4.3 Project Organization
As outlined above, this project will have 4 major deliverables, then a final release. Project development will be organized similarly, with the first and second deliverable grouped into a single portion, leaving 3 remaining: 

1. In-match features
2. Interactive features
3. Settings

### 4.3.1 In-match features
The in-match features consist of any and all features that will be encountered and relied on while a match is in progress and active. As this is the "bread and butter" of the project, it will be completed first.

1. Physics-based weapon movement
2. Collision physics for weapons
3. Semi-competent ai
4. Psuedo-event-driven blocking
5. Secondary powers for other hand

### 4.3.2 Interactive features
The interactive features are those that the user interacts with, particularly when in a menu of any kind, whether it be in-match while paused, in the main menu, or otherwise. As this is only helpful when matches are noteworthy and polished, this will be completed third.

1. Level design
2. GUI design
3. Sound design

### 4.3.3 Settings
The settings will be accessible and configurable properties that allow the user ease of access and efficency when starting a match, as well as properties that change the game to properly reflect the range of movement of the user.

1. Configurations
2. Two-handed capabilities for user

## 4.4 Schedule
This section provides schedule information for Barrier to Entry.

###4.4.1 GANTT Chart
The project's GANTT chart can be found on my Github Pages-hosted link [here](http://ajohn104.github.io/BarrierToEntry/gantt.html). Should the link go down for any reason, the source code can be viewed on the [gh-pages branch here](https://github.com/ajohn104/BarrierToEntry/blob/gh-pages/gantt.html).

###4.4.2 Task/Resource Table
<table cellpadding=10>
    <tr>
        <td align="justify"><strong>Task</strong></td>
        <td align="justify"><strong>Resource</strong></td>
    </tr>
    <tr>
        <td>In-match features</td>
        <td>Razer Hydra, strong PC (from requirements)</td>
    </tr>
    <tr>
        <td>Interactive features</td>
        <td>Oculus Rift, Razer Hydra, strong PC</td>
    </tr>
    <tr>
        <td>Configurations</td>
        <td>Razer Hydra, strong PC</td>
    </tr>
    <tr>
        <td>Fine Tuning</td>
        <td>Oculus Rift, Razer Hydra, strong PC</td>
    </tr>
    <tr>
        <td>Final Delivery</td>
        <td>Github (for hosting)</td>
    </tr>
</table>