import Swal from 'sweetalert2';

// Success Alert
export const showSuccess = (msg) => {
  Swal.fire({
    icon: 'success',
    title: 'Success!',
    text: msg,
    timer: 2000,
    showConfirmButton: false,
    fontFamily: 'Oswald'
  });
};

// Error Alert (Backend errors ke liye)
export const showError = (error) => {
  const message = error.response?.data?.message || "Something went wrong!";
  Swal.fire({
    icon: 'error',
    title: 'Oops...',
    text: message,
    confirmButtonColor: '#e74c3c'
  });
};

// Confirm Dialog (Delete/Release ke liye)
export const confirmAction = async (title, text) => {
  const result = await Swal.fire({
    title: title,
    text: text,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#e74c3c',
    cancelButtonColor: '#64748b',
    confirmButtonText: 'Yes, proceed!'
  });
  return result.isConfirmed;
};