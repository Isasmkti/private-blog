import { defineStore } from 'pinia'
import * as moduleService from '../services/postsService'

export const usePostStore = defineStore('posts', {
  state: () => ({
    posts: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchAllPosts() {
      try {
        this.loading = true
        this.posts = await moduleService.getPosts()
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    }
  }
})