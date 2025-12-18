# Links
Links To Deployed Website (accessible to anyone): 
* https://volunteer-management-sys-36160.web.app/
* https://volunteer-management-sys-36160.firebaseapp.com/ 

Links to Firebase Console Dashboard (access is only permitted to team member's personal emails):
* __Firebase Console__: https://console.firebase.google.com/u/0/project/volunteer-management-sys-36160/overview
* __Data Connect__: https://console.firebase.google.com/u/0/project/volunteer-management-sys-36160/dataconnect/locations/europe-west2/services/volunteer-management-sys-36160-service/schema
* __Cloud Functions__: https://console.firebase.google.com/u/0/project/volunteer-management-sys-36160/functions

# Table of Contents:
1. [Pre-requisites](#Pre-requisites)
2. [Folder Breakdown](#Folder-Breakdown)
3. [Setting up the Project](#Setting-up-the-Project)
4. [Developing and Working on either end of the Stack](#Developing-and-Working-on-either-end-of-the-Stack) <br>
4.1. [Frontend](#Frontend) <br>
4.2. [Backend](#Backend)
5. [Useful Commands](#Useful-Commands) <br>
5.1. [React](#React) <br>
5.2. [Firebase-related](#Firebase-related) <br>
5.2.1. [Best-One](#Best-One) <br>
6. [To Do](#To-Do)  
   
# Pre-requisites
Before being able to run the code within this repository, you're going to need to first download the NodeJS package manager provided you haven't got it installed already. Both Firebase and React manage their lists dependencies using JavaScript package files (in JSON) and so Node is required to run and install them.

Here is a Link to download NodeJS: https://nodejs.org/en/download/current <br> <br>
__Note: It shouldn't take too long to download, but it may require you to restart your computer.__

# Folder Breakdown
* __Client__: This is the folder that contains all the subfolders and files for the __frontend__ of our system. You'll notice that the only thing inside it is the ```"web"``` folder. This is because the folder (Client) is designed to contain each separate frontend system that we could (but we're not going to) develop - like Web, iOS, Android, etc - as they would all look different and so require different code. What we are, however, building is the web version of the application and therefore we are using the ```web``` folder. Inside the ```web``` folder you will notice one further subfolder named ```app```, which stores the code for the __customer-facing__ frontend part of the system. However, if we were to develop, let's say, an admin frontend (like the admin of the application - not an organisation in the context of what we are making), we would create another folder named ```admin```, for instance.
  
* __Services__: This is the folder that represents all the services used to do with our __backend__ of the system. At the minute, you'll notice that the only thing inside it is the ```"functions"``` folder, which is where the code to do do with Google Cloud __Functions__ is stored. The code here is written in Python and so takes a slightly different format when it comes to specificying dependencies - a ```"requirements.txt"``` file rather than a ```"package.json"``` file.

# Setting up the Project
Once you've successfully installed NodeJS onto your computer and have opened up the project within an IDE of your choice, you're going to need to download the required dependencies in order to run the Firebase commands. I will describe how to do these steps using the "Command Prompt" (cmd.exe) terminal. I presume Git Bash, Powershell and whatever Mac uses will have similar syntax.

1. Firstly, you're going to want to make sure the terminal is set to the root folder of the application. To do so, open the terminal on your IDE. I am using Visual Studio Code, so for me it is View (on the ribbon at the top of the screen) > Terminal. On Windows, the shortcut is Crtl + ' (the apostrophe).

From here, you're location should read as: ```"~/volunteer_management_system/"```

2. Then, simply run the command: ```"npm install"```. This will download all the dependencies from the package.json folder in the root directory. Once the imported dependencies have finished installing, you'll now notice you now have a new folder called "node_modules". This is where all the dependencies have now been installed.

3. Now, in order for you to deploy anything on Firebase, you are going to need to sign into an account. To do so, please type and run the command: ```"npx firebase-tools login"```. Once ran, you should be presented by a few yes/no set-up questions. Choose whatever answers suit you best.

If you're curious: We've used "npx" instead of "npm" as firebase-tools has been installed locally to this file rather than globally on your system. You can still use "npm" - it doesn't really matter. 

4. Once you've answered these questions, you should be brought to the browser to choose an account to sign in with. __Please Note:__ You can only use an account that has been I (Scott) have provided within Firebase. These are your university account emails. Since you all have permission to the Firebase account through your emails, presumably you can log-on to the Firebase project (@https://console.firebase.google.com/u/0/project/volunteer-management-sys-36160/overview) and add your personal email under the "Usage and Permissions" screen.

If you have already logged into Firebase using your personal email, please enter the following command to reset your credentials and then login again: ```"npx firebase-tools logout"```.

# Developing and Working on either end of the Stack
Before you begin developing on either the frontend or backend of the stack, you're going to need to first install the required packages for either section. In this section, I am going to describe how to do this using the terminal as done before.

## Frontend
To download the dependencies of the frontend, we are going to follow a very similar process to before to what we have done before. 

1. Firstly, we are going to now 'navigate' ourselves into the frontend application using the command: ```cd client/web/app```.
  
2. From here, we simply need to run the same NodeJS command as we have used before: ```"npm install"```.

__Note:__ When you are deploying the frontend of the program, remember to first 'build' the platform as the ```app/build folder``` files are the ones deployed to Firebase.
## Backend
The process for installing dependencies and setting up the backend are nearly identical to that of the frontend. However, as Python is an interpreted language rather than compiled, we will also need to set up a virtual environment. As at the time of writing (06/11/2025), the only part of our backend that we have got is the Google Cloud Functions so this is where we'll navigate to.

1. If you are starting at the root folder for the application, you'll simply need to run the ```cd services/functions``` command to navigate into the backend.
1b. However, if you are continuing on from installing the frontend, we will need to run the command ```cd ../../../services/functions``` instead. For context, this command goes back 3 levels of directories before going forwards into the functions folder.
2. Before we start installing dependencies, we will first need to create the Python virtual environment (also known as venv). To do so, run the following Python-based command in the terminal: ```python -m venv venv```. As you will see, a new folder named ```"venv"``` has been created inside of the ```"functions"``` folder.
3. We now need to 'activate' the environment to ensure the dependencies will be installed locally to this environment and - by extension - the interpreter. __Note:__ Depending on your operating system of your laptop/computer, the following command will be slightly different as Python is installed with different folder names on different systems. For Windows users, run: ```venv\Scripts\activate.bat```. For Mac users, run ```venv\bin\activate.bat``` instead.
4. Now, we just need to download the Python dependencies: ```pip install -r requirements.txt```. You'll know the dependencies are installed by checking ```venv/Scripts``` or ```venv/bin``` and seeing the likes of ```flask.exe``` and several firebase-related tools.

# Useful Commands
__Note:__ These commands need to be ran in their corresponding folder in order to work. For ease of use, I have provided the folders paths for each section.

## React
Folder: /volunteer_management_system/client/web/app/

* ```npm run dev```: Runs the frontend locally on port 5173.
* ```npm run build```: Compiles the frontend into static files so that it is ready for deployment.

## Firebase-related
To run these commands, you will simply need to be within the root folder of the application.
Folder: /volunteer_management_system/

* ```npx firebase deploy --only hosting```: Deploys only the frontend (the hosting) part of our website. If you attempt to run the command without the ```--only hosting``` flag, you will receive an error as Google Cloud Functions requires me to change the billing plan of the platform. 
* ```npx firebase emulators:start```: Starts a test environment of the application on your computer using several different ports.
* ```npx firebase emulators:start --only dataconnect```: Only starts a test environment for the dataconnect aspect of the application. This allows you to execute queries on a local database version of the one on Firebase. Very useful for testing only the frontend and database in a development enviromnment.
* ```npx firebase dataconnect:sdk:generate --watch```: Re-generates the DataConnect SDK in the frontend application (```/client/web/app```) to reflect any changes made in the ```/dataconnect``` folder.

### Best One
* ```npm run dev```: Executes a concurrent command which simultaneously runs the frontend as well as the Data Connect, Authentication and Cloud Functions emulators. Incredibly useful when developing both the front- and back-end together as updates immediately affect the environment. Also saves you from having to run ```npx firebase emulators:start``` (from the root directory) and ```npm run dev``` (from the client/app/web directory) in two different terminals. __DOESN'T WORK ON MAC


# To Do
* We are finished
