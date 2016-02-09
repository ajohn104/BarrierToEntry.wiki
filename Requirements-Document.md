#1. Requirements Document for Barrier to Entry

##1.1 Introduction
Barrier to Entry is a first person virtual reality game, built using the Unity 5 engine. It relies on the Oculus Rift for head tracking and the Razer Hydra for hand tracking, providing the user with more control over their body than most other games of its type. 

##1.2 Functional Requirements
All functional requirements for the game are related to the usage of the game by the user, and will be structured to reflect that. Due to the nature of virtual reality, some of these requirements will be geared toward making game play a more pleasant experience.

###1.2.1 Graphical User Interface
####1.2.1.1 The Graphical User Interface (GUI) will provide a menu system to access a number of features
####1.2.1.2 The GUI will be available at all times, both between matches and during matches
####1.2.1.3 The GUI will support virtual reality headset input for navigation
####1.2.1.4 The GUI will support controller input for navigation
###1.2.2 Input Configuration
####1.2.2.1 The dominant hand can be configured to either left or right
####1.2.2.2 The user's arm length can be calibrated via the controllers
####1.2.2.3 Profiles can be added to store arm length to avoid recalibration upon starting the game
####1.2.2.4 The controllers will be calibrated for relative position at the beginning of each match
###1.2.3 Input
####1.2.3.1 Input will be considered from both the VR headset and the controllers
####1.2.3.2 Input from the dominant hand will be used to control the weapon
####1.2.3.3 Input from the non-dominant hand will be used for gesture-based actions
###1.2.4 Block Mechanics
####1.2.4.1 Attacks should be able to be blocked, such that the offensive weapon is completely stopped by the defensive one
####1.2.4.2 Blocks should be able to be crushed, such that the offensive weapon can break through a block
####1.2.4.3 Attacks should be able to be deflected, such that the defensive weapon can deflect away an attack
####1.2.4.4 An actor should be staggered upon having their block crushed through or their attack deflected
###1.2.5 Hand-Gesture Mechanics
####1.2.5.1 The user should be able to use a gesture to signal one of several actions to occur
###1.2.6 Health Mechanics
####1.2.6.1 All actors should have a specific amount of health
####1.2.6.2 Upon losing all health, an actor should die
####1.2.6.3 Upon taking a direct hit from a weapon other than their own, a player should lose health
###1.2.7 Force (physics) Mechanics
####1.2.7.1 During a block sequence, an actor should be able to apply more force to their block or attack by placing both hands on the weapon grip.
####1.2.7.2 During a block sequence, the user should be able to apply more force to their block or attack by quickly pressing a specific button
###1.2.8 Match Mechanics
####1.2.8.1 A match is defined to be an instance of a fight
####1.2.8.2 A match should end when one team is completely eliminated
####1.2.8.3 A match should consist of two or more teams
####1.2.8.4 A team should consist of one or more actors
####1.2.8.5 An actor is any character that exists within the match for the purpose of fighting, including the player and AI

##1.3 Performance Requirements

###1.3.1 Input Tracking Latency
####1.3.1.1 The game should respond to the user's movement in real time
###1.3.2 Frame Rate
####1.3.2.1 The game should consistently run at 75 frames per second or higher

##1.4 Environment Requirements

Barrier To Entry has two different environments, development and execution. Development concerns the resources needed to develop and modify the game, whereas execution concerns those resources needed to actually play the game. As a rule of thumb, all resources listed in execution should also be considered a requirement for development, as developing the game requires the capability of running the game.
###1.4.1 Development Environment Requirements
In order to develop for Barrier to Entry, Unity 5.2.2f1 must be installed. Although other versions of Unity 5 may work, the only guaranteed version is 5.2.2f1.
###1.4.2 Execution Environment Requirements
Barrier to Entry is a virtual reality game, and as a result many of the requirements are heightened to serve this. Additionally, laptops of any kind are not supported, regardless of hardware level.

Following are the hardware requirements for Barrier to Entry:

      Catagory           Requirement
      ----------------   -----------------
      Processor          Intel i5-4590 equivalent or greater
      Hard Drive Space   3GB or more
      RAM                8GB or more
      GPU                NVIDIA GTX 970 / AMD 290 equivalent or greater
      Display            Oculus DK2 or later model
      Sound Card         Optional
      Peripheral         Razer Hydra by Sixense

Following are the software requirements for Barrier to Entry:

      Catagory          Requirement
      ----------------  -----------------
      OS                Windows 8 or 10
      Oculus Runtime    PC Runtime for Windows v0.8.0.0-beta