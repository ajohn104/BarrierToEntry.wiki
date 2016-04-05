#1. Requirements Document for Barrier to Entry

##1.1 Introduction
Barrier to Entry is a first person virtual reality game, built using the Unity 5 engine. It relies on the Oculus Rift for head tracking and the Razer Hydra for hand tracking, providing the user with more control over the in-world avatar's body than most other games of its type. 

##1.2 Functional Requirements
All functional requirements for the game are structured under the sections of Graphical User Interface, Input Configuration, Input, Block Mechanics, Hand-Gesture Mechanics, Health Mechanics, Force (physics) Mechanics, and Match Mechanics. These sections are separated in order to distinguish individual facets of the user's own experience that only together form a whole.

###1.2.1 Graphical User Interface
####1.2.1.1 The Graphical User Interface (GUI) shall provide a menu system to access a number of features. System features will include, but not be limited to, the following: 
- A button to log in or out of a profile (main menu)
- A button to create a new profile (main menu)
- A button to begin the configuration utility (main menu)
- A button to start a new match (main menu)
- A button to exit the game (main menu)
- A button to resume a match (pause menu)
- A button to exit to the main menu (pause menu)
- A button to view controls (pause menu) 

####1.2.1.2 The GUI shall be available at all times, both between matches and during matches
####1.2.1.3 The GUI shall support virtual reality headset input for interaction with GUI
####1.2.1.4 The GUI shall support controller input for interaction with GUI
###1.2.2 Input Configuration
####1.2.2.1 The dominant hand can be configured to either left or right
####1.2.2.2 The user's arm length can be calibrated via the controllers
####1.2.2.3 The user shall be able to add profiles
####1.2.2.4 Profiles shall store arm length as well as the user's preferred hand
####1.2.2.5 The controllers shall be calibrated for relative position to their base module whenever time is resumed for a match, such as the beginning of a match and when the match is un-paused
###1.2.3 Input
####1.2.3.1 Input shall be considered from both the VR headset and the controllers
####1.2.3.2 Input from the dominant hand shall be used to control the weapon
####1.2.3.3 Input from the non-dominant hand shall be used for control of the position and velocity of distant objects as well as a direct mapping to the corresponding hand on the in-game avatar
###1.2.4 Block Mechanics
####1.2.4.1 Attacks shall be able to be blocked, such that the offensive weapon is completely stopped by the defensive one
####1.2.4.2 Blocks shall be able to be crushed, such that the offensive weapon can break through a block
####1.2.4.3 Attacks shall be able to be deflected, such that the defensive weapon can deflect away an attack
####1.2.4.4 An actor shall be staggered upon having their block crushed through or their attack deflected
###1.2.5 Hand-Gesture Mechanics
####1.2.5.1 The user shall be able to use the velocity and orientation of their non-dominant hand to control distant object
###1.2.6 Health Mechanics
####1.2.6.1 All actors shall have 100 health
####1.2.6.2 Upon losing all health, an actor shall die
####1.2.6.3 Upon taking a direct hit from a weapon other than their own, a player shall lose roughly 40 health times the velocity of the weapon
###1.2.7 Force (physics) Mechanics
####1.2.7.1 During a block sequence, an actor shall be able to apply more force to their block or attack by placing both hands on the weapon grip.
####1.2.7.2 During a block sequence, the user shall be able to apply more force to their block or attack by quickly pressing a specific button
###1.2.8 Match Mechanics
####1.2.8.1 A match is defined to be an instance of a fight
####1.2.8.2 A match shall end when one team is completely eliminated
####1.2.8.3 A match shall consist of two or more teams
####1.2.8.4 A team shall consist of one or more actors
####1.2.8.5 An actor is any character that exists within the match for the purpose of fighting, including the player and AI

##1.3 Performance Requirements

###1.3.1 Input Tracking Latency
####1.3.1.1 The game shall respond to the user's movement in real time
###1.3.2 Frame Rate
####1.3.2.1 The game shall consistently run at 75 frames per second or higher

##1.4 Environment Requirements

Barrier To Entry has two different environments, development and execution. Development concerns the resources needed to develop and modify the game, whereas execution concerns those resources needed to actually play the game. As a rule of thumb, all resources listed in execution should also be considered a requirement for development, as developing the game requires the capability of running the game.
###1.4.1 Development Environment Requirements
In order to develop Barrier to Entry, Unity 5.2.2f1 must be installed on the development computer. Although other versions of Unity 5 may work, the only guaranteed version is 5.2.2f1.
###1.4.2 Execution Environment Requirements
Barrier to Entry is a virtual reality game, and as a result many of the requirements are heightened to serve this. Additionally, laptops of any kind are not supported, regardless of hardware level.

Following are the hardware requirements for Barrier to Entry:

      Category           Requirement
      ----------------   -----------------
      Processor          Intel i5-4590 equivalent or greater
      Hard Drive Space   3GB or more
      RAM                8GB or more
      GPU                NVIDIA GTX 970 / AMD 290 equivalent or greater
      Display            Oculus DK2 or later model
      Sound Card         Optional
      Peripheral         Razer Hydra by Sixense
      Peripheral		 Xbox One Controller for Windows

Following are the software requirements for Barrier to Entry:

      Category          Requirement
      ----------------  -----------------
      OS                Windows 8 or 10
      Oculus Runtime    PC Runtime for Windows v0.8.0.0-beta