import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-app.js';
import { getAuth, signOut } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, collection, serverTimestamp } from 'https://www.gstatic.com/firebasejs/9.22.2/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyCrqrzL4Et2S56Ib4gi3ianjBqO1-0_bFg",
  authDomain: "tutor-c0f7d.firebaseapp.com",
  projectId: "tutor-c0f7d",
  storageBucket: "tutor-c0f7d.firebasestorage.app",
  messagingSenderId: "1032610755412",
  appId: "1:103261075412:web:daabbe2830190ec1",
  measurementId: "G-CXSZ38F01N"
};

export const SUPER_ADMIN_UID = '1ffJTSdoNsgcQOxtmyHvFenJcNu2';
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const allClasses = ['6','7','8','9','10','11','12'];

export async function getUserDoc(uid) {
  if(!uid) return null;
  const snap = await getDoc(doc(db,'users',uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveUserDoc(uid, data, merge = true) {
  return setDoc(doc(db,'users',uid), data, { merge });
}

export async function ensureProfile(user) {
  if(!user) return null;
  const existing = await getUserDoc(user.uid);
  if(existing) return existing;
  const profile = {
    name: user.displayName || user.email?.split('@')[0] || 'Student',
    email: user.email || '',
    role: 'student',
    class: null,
    createdAt: serverTimestamp(),
    suspended: false
  };
  await setDoc(doc(db,'users',user.uid), profile, { merge:true });
  return profile;
}

export function extractYouTubeID(url) {
  if(!url) return null;
  const regexes = [/[?&]v=([^&#]+)/, /youtu\.be\/([^?&#]+)/, /embed\/([^?&#]+)/];
  for(const regex of regexes){
    const m = url.match(regex);
    if(m && m[1]) return m[1];
  }
  return url.length <= 20 ? url : null;
}

export function classOptions(selected = '6') {
  return allClasses.map(c => `<option value="${c}" ${selected===c?'selected':''}>Class ${c}</option>`).join('');
}

export function toast(message, type='info') {
  const toastEl = document.getElementById('toast');
  if(!toastEl) return;
  toastEl.innerHTML = `<div class="glass p-4 rounded shadow-lg ${type==='error'?'border-red-500':'border-emerald-500'}">${message}</div>`;
  toastEl.classList.remove('hidden');
  setTimeout(()=>toastEl.classList.add('hidden'),3500);
}

export function showModal(html) {
  const modal = document.getElementById('modal');
  if(!modal) return;
  modal.querySelector('.modal-content').innerHTML = html;
  modal.classList.remove('hidden');
}

export function closeModal() {
  const modal = document.getElementById('modal');
  if(modal) modal.classList.add('hidden');
}

export async function signOutUser() {
  await signOut(auth);
}
