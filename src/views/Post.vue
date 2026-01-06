<template>
  <div class="posts">
    <div
      v-for="post in postStore.posts"
      :key="post.id"
      class="post-card"
    >
      <img
        :src="post.image_url"
        alt="Post image"
        class="post-image"
      />

      <div class="post-content">
        <h2 class="post-author">
          Post by: {{ post.user?.name ?? 'Unknown' }}
        </h2>

        <h1 class="post-title">{{ post.title }}</h1>
        <p class="post-text">{{ post.content }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.posts {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  max-width: 800px;
  margin: 0 auto;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
}

.post-card {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.post-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.08);
}

.post-image {
  width: 100px;
  height: 100px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}

.post-content {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.post-author {
  font-size: 14px;
  font-weight: 500;
  color: #6b7280; /* gray-500 */
}

.post-title {
  font-size: 20px;
  font-weight: 600;
  color: #111827; /* gray-900 */
  margin: 0;
}

.post-text {
  font-size: 15px;
  line-height: 1.6;
  color: #374151; /* gray-700 */
}
</style>


<script setup>
import { onMounted } from 'vue';
import { usePostStore } from '../stores/postsStore';
const postStore = usePostStore();

onMounted(() => {
    postStore.fetchAllPosts();
});
</script>

