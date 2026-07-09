const DEFAULT_PROFILE = {
  firstName: 'Admin',
  lastName: 'User',
  email: 'admin@healthcare.com',
  phone: '+1 (555) 123-4567',
  department: 'Administration',
  location: 'New York, NY',
  bio: 'Healthcare administrator with over 10 years of experience in medical operations and patient care coordination.'
};

function getProfileData() {
  const saved = localStorage.getItem('admin_profile');
  return saved ? JSON.parse(saved) : { ...DEFAULT_PROFILE };
}

function setProfileEditing(editing) {
  ['firstName', 'lastName', 'profile-email', 'phone', 'department', 'location', 'bio'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.disabled = !editing;
  });

  const actions = document.getElementById('profile-actions');
  if (!actions) return;

  actions.innerHTML = editing
    ? `<button class="btn btn-outline" id="cancel-profile-btn" type="button">Cancel</button>
       <button class="btn btn-primary" id="save-profile-btn" type="button">Save Changes</button>`
    : `<button class="btn btn-primary" id="edit-profile-btn" type="button">Edit Profile</button>`;

  bindProfileButtons();
}

function bindProfileButtons() {
  document.getElementById('edit-profile-btn')?.addEventListener('click', () => setProfileEditing(true));
  document.getElementById('cancel-profile-btn')?.addEventListener('click', () => {
    const data = getProfileData();
    document.getElementById('firstName').value = data.firstName;
    document.getElementById('lastName').value = data.lastName;
    document.getElementById('profile-email').value = data.email;
    document.getElementById('phone').value = data.phone;
    document.getElementById('department').value = data.department;
    document.getElementById('location').value = data.location;
    document.getElementById('bio').value = data.bio;
    setProfileEditing(false);
  });
  document.getElementById('save-profile-btn')?.addEventListener('click', () => {
    const data = {
      firstName: document.getElementById('firstName').value,
      lastName: document.getElementById('lastName').value,
      email: document.getElementById('profile-email').value,
      phone: document.getElementById('phone').value,
      department: document.getElementById('department').value,
      location: document.getElementById('location').value,
      bio: document.getElementById('bio').value
    };
    localStorage.setItem('admin_profile', JSON.stringify(data));
    document.getElementById('profile-name').textContent = `${data.firstName} ${data.lastName}`;
    document.getElementById('profile-email-display').textContent = data.email;
    document.getElementById('profile-location').innerHTML = `${ICONS.mapPin} ${data.location}`;
    setProfileEditing(false);
    showToast('Profile updated successfully');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const data = getProfileData();
  document.getElementById('firstName').value = data.firstName;
  document.getElementById('lastName').value = data.lastName;
  document.getElementById('profile-email').value = data.email;
  document.getElementById('phone').value = data.phone;
  document.getElementById('department').value = data.department;
  document.getElementById('location').value = data.location;
  document.getElementById('bio').value = data.bio;
  document.getElementById('profile-name').textContent = `${data.firstName} ${data.lastName}`;
  document.getElementById('profile-email-display').textContent = data.email;
  document.getElementById('profile-location').innerHTML = `${ICONS.mapPin} ${data.location}`;
  bindProfileButtons();
});
