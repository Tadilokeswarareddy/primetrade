This is a simple Notes App where users can create, list, and delete notes. The app also has user authentication, so only logged-in users can access their own notes.
The backend is built using Django REST Framework (DRF), and the frontend is made with React.

User Registration & Login using JWT
Create Notes with a title and description
View All Notes created by the logged-in user
Delete Notes easily
Secure API — Each user can see only their own notes
Modern Frontend with React

backend end points

http://localhost:8000/api/register to register new user
http://localhost:8000/api/token.   to login/create refresh and access token
http://localhost:8000/api/token/refresh  to get new access token after the old one gets expired with refresh token 
http://localhost:8000/api/notes.    to get all the notes and create notes
http://localhost:8000/api/notesdelete/<int:pk>/ to delete a single note


This Notes App is a simple full-stack project where a user can safely manage their notes after logging in. It is a great example of using React on the frontend and Django DRF with JWT on the backend to build a clean and secure application.