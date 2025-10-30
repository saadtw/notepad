import toast from 'react-hot-toast'

export const customToast = {
  success: (message, options = {}) => {
    toast.dismiss()
    return toast.success(message, options)
  },

  error: (message, options = {}) => {
    toast.dismiss()
    return toast.error(message, options)
  },

  loading: (message, options = {}) => {
    toast.dismiss()
    return toast.loading(message, options)
  },

  info: (message, options = {}) => {
    toast.dismiss()
    return toast(message, { icon: 'ℹ️', ...options })
  },

  warning: (message, options = {}) => {
    toast.dismiss()
    return toast(message, { icon: '⚠️', ...options })
  },

  promise: (promise, messages, options = {}) => {
    toast.dismiss()
    return toast.promise(promise, messages, options)
  }
}

export default customToast