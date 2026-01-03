import React, { createContext, useContext, useEffect, useState } from 'react';
import io from 'socket.io-client';
import { useAuth } from './AuthContext';
import Swal from 'sweetalert2';

const SocketContext = createContext();

export const useSocket = () => useContext(SocketContext);

export const SocketProvider = ({ children }) => {
    const [socket, setSocket] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        if (user) {
            // console.log("Initializing socket for user:", user);
            const newSocket = io('http://localhost:5000');

            newSocket.on('connect', () => {
                // console.log("Socket connected:", newSocket.id);
                // Join room logic
                // we need to know if user is student/teacher/admin to join correct room
                // existing user object has role?

                // We trust the client to say who they are for room joining 
                // In a stricter app, we would authenticate the socket with a token.
                // Here we will emit 'join_room' with user info.

                // We need to fetch the specific ID (student_id or teacher_id) if not in user object.
                // Assuming user object has basic user info. 
                // Actually, the server expects role and ID. 
                // The 'user' from AuthContext usually (in this app) has generic user info.
                // We might need to handle this carefully.
                // Let's check what 'user' contains in AuthContext.

                // Assuming it has data needed or we just send user.id and server maps it?
                // Server logic: if role is teacher, expects data.id to be TEACHER table id? Or USER table id?
                // Server: `const room = teacher_${data.id}`. The socket join logic uses data.id.
                // The TeacherController logic: `io.to(teacher_${course.teacher_id})`. 
                // That is the TEACHER table ID.
                // The AuthContext user probably has `id` from USERS table.
                // This means the client needs to know its Teacher ID or Student ID.

                // NOTE: For simplicity in this demo, since we don't have an endpoint to easily get "my teacher id" without an API call,
                // we might need to rely on the backend to handle user_id -> teacher_id mapping for room joining if we change server.
                // OR, we just fetch the profile on load.

                // Let's emit what we have and see if we can improve server or client.
                // Actually, looking at previous steps... I implemented server to:
                // `if (data.role === 'teacher' && data.id)` -> joins `teacher_${data.id}`.
                // This `data.id` MUST be the one we use to emit to. 
                // In `student.controller.js`: `io.to(teacher_${course.teacher_id})`.

                // So the client MUST send the Teacher ID (not User ID).
                // Does `user` object have it?

                // I will add an API call inside this effect to get the profile ID based on role.
            });

            newSocket.on('notification', (data) => {
                Swal.fire({
                    toast: true,
                    position: 'top-end',
                    icon: data.type || 'info', // success, error, warning, info
                    title: data.message,
                    showConfirmButton: false,
                    timer: 3000,
                    timerProgressBar: true
                });
            });

            setSocket(newSocket);

            return () => newSocket.close();
        }
    }, [user]);

    // Effect to join room after socket and user are ready
    useEffect(() => {
        if (socket && user) {
            // console.log("Joining room for:", user.role, user.profileId || user.id);

            // Join specific room based on role and profileId
            if (user.role === 'admin') {
                socket.emit('join_room', { role: 'admin' });
            } else if (user.role === 'teacher') {
                // If profileId is available from login, use it. 
                // If not (legacy session), we might default to user.id but server expects teacher_id.
                // Since we updated login, new logins will work. Old sessions might need relogin.
                if (user.profileId) {
                    socket.emit('join_room', { role: 'teacher', id: user.profileId });
                }
            } else if (user.role === 'student') {
                if (user.profileId) {
                    socket.emit('join_room', { role: 'student', id: user.profileId });
                }
            }
        }
    }, [socket, user]);

    // HACK for DEMO:
    // I will modify `Login` response to return the student/teacher ID.
    // And store it in AuthContext. 
    // This is cleaner than fetching again.

    return (
        <SocketContext.Provider value={{ socket }}>
            {children}
        </SocketContext.Provider>
    );
};
