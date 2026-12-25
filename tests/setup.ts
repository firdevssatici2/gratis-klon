import { computed, ref } from 'vue'
import { vi } from 'vitest'

// Nuxt bu işlevleri otomatik içe aktarır; testler Nuxt olmadan çalıştığı için burada tanımlanır.
vi.stubGlobal('ref', ref)
vi.stubGlobal('computed', computed)
