<template>
  <article class="blocked-contact-item">
    <div class="blocked-contact-item__content">
      <span class="blocked-contact-item__type">
        {{ blockedContactTypeLabels[blockedContact.type] }}
      </span>

      <h3 class="blocked-contact-item__value">
        {{ blockedContact.value }}
      </h3>

      <p class="blocked-contact-item__reason">
        {{ blockedContact.reason }}
      </p>

      <p class="blocked-contact-item__date">
        Дата блокировки: {{ formattedDate }}
      </p>
    </div>

    <button
      class="blocked-contact-item__remove"
      type="button"
      @click="emit('remove', blockedContact.id)"
    >
      Убрать из блокировки
    </button>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import {
  blockedContactTypeLabels,
  type BlockedContact,
} from '@/mock/adminData'

const props = defineProps<{
  blockedContact: BlockedContact
}>()

const emit = defineEmits<{
  remove: [blockedContactId: number]
}>()

const formattedDate = computed(() => {
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(props.blockedContact.createdAt))
})
</script>

<style scoped>
.blocked-contact-item {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;

  padding: 20px;
  border: 1px solid rgba(220, 38, 38, 0.18);
  border-radius: var(--radius-lg);
  background: rgba(220, 38, 38, 0.035);
  box-shadow: var(--shadow-card);
}

.blocked-contact-item__content {
  display: grid;
  gap: 8px;
}

.blocked-contact-item__type {
  width: fit-content;
  padding: 5px 9px;
  border-radius: 999px;

  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font-size: 12px;
  font-weight: 800;
  line-height: 1;
}

.blocked-contact-item__value {
  margin: 0;

  color: var(--color-text);
  font-size: 20px;
  line-height: 1.25;
  word-break: break-word;
}

.blocked-contact-item__reason,
.blocked-contact-item__date {
  margin: 0;

  color: var(--color-muted);
  font-size: 14px;
  line-height: 1.5;
}

.blocked-contact-item__date {
  font-weight: 700;
}

.blocked-contact-item__remove {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  flex-shrink: 0;

  min-height: 36px;
  padding: 9px 12px;
  border: none;
  border-radius: var(--radius-sm);
  background: rgba(220, 38, 38, 0.08);
  color: var(--color-danger);

  font: inherit;
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  cursor: pointer;

  transition:
    background-color 0.2s ease,
    opacity 0.2s ease;
}

.blocked-contact-item__remove:hover {
  background: rgba(220, 38, 38, 0.14);
}

@media (max-width: 760px) {
  .blocked-contact-item {
    display: grid;
  }

  .blocked-contact-item__remove {
    width: fit-content;
  }
}

@media (max-width: 520px) {
  .blocked-contact-item {
    padding: 20px;
  }

  .blocked-contact-item__remove {
    width: 100%;
  }
}
</style>