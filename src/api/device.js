import { defineStore } from 'pinia'
import request from '../utils/request'
import { API_CONFIG } from '../config/api'

export const useDeviceStore = defineStore('device', {
  state: () => ({
    devices: [],
    alarms: [],
    isPolling: false,
    pollingInterval: null
  }),

  getters: {
    getDeviceById: (state) => (id) => {
      return state.devices.find(device => device.id === id)
    },
    getActiveAlarms: (state) => {
      return state.alarms.filter(alarm => alarm.status === 'active')
    },
    getDevicesByStatus: (state) => (status) => {
      return state.devices.filter(device => device.currentStatus === status)
    }
  },

  actions: {
    // 获取监控状态数据
    async fetchMonitorStatus() {
      try {
        console.log('获取设备状态数据')

        // 注释掉真实的API请求，使用模拟数据
        // const response = await request.get(API_CONFIG.ENDPOINTS.MONITOR_STATUS)
        // const data = response.data || { devices: [], alarms: [] }

        // 如果是第一次加载（设备列表为空），初始化模拟数据
        if (this.devices.length === 0) {
          const initialData = {
            devices: [
              {
                "id": "waterHose2",
                "name": "消防水带2",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              },
              {
                "id": "boxDoor",
                "name": "箱体门",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.26"
              },
              {
                "id": "liquidLevel",
                "name": "泡沫液位",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              },
              {
                "id": "waterHose1",
                "name": "消防水带1",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              },
              {
                "id": "foamGun",
                "name": "泡沫喷枪",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              },
              {
                "id": "waterPressure",
                "name": "水压监测",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.261"
              },
              {
                "id": "fireExtinguisher3",
                "name": "灭火器3",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              },
              {
                "id": "fireExtinguisher2",
                "name": "灭火器2",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              },
              {
                "id": "waterGun1",
                "name": "消防水枪1",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              },
              {
                "id": "fireExtinguisher1",
                "name": "灭火器1",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.258"
              },
              {
                "id": "waterGun2",
                "name": "消防水枪2",
                "currentStatus": "NORMAL",
                "lastStatusChangeTime": "2025-08-16T06:36:19.259"
              }
            ],
            alarms: []
          }

          console.log('初始化设备状态数据:', initialData)
          console.log('设备列表详情:', initialData.devices)
          if (initialData.devices && initialData.devices.length > 0) {
            console.log('设备名称列表:', initialData.devices.map(d => d.name))
            console.log('设备ID列表:', initialData.devices.map(d => d.id))
          }
          this.devices = initialData.devices || []
          this.alarms = initialData.alarms || []
          return initialData
        } else {
          // 后续轮询时，保持当前设备状态，只更新告警信息
          console.log('保持当前设备状态，仅更新告警信息')
          // 这里可以添加告警信息的更新逻辑
          return { devices: this.devices, alarms: this.alarms }
        }
      } catch (error) {
        console.error('获取监控状态失败:', error)

        // API连接失败时，保持当前数据状态
        console.log('API连接失败，保持当前设备状态')
        return { devices: this.devices, alarms: this.alarms }
      }
    },



    // 开始轮询
    startPolling() {
      if (this.isPolling) return

      this.isPolling = true
      // 立即执行一次
      this.fetchMonitorStatus()

      // 每1秒轮询一次
      this.pollingInterval = setInterval(() => {
        this.fetchMonitorStatus()
      }, 1000)
    },

    // 停止轮询
    stopPolling() {
      if (this.pollingInterval) {
        clearInterval(this.pollingInterval)
        this.pollingInterval = null
      }
      this.isPolling = false
    },

    // 切换设备状态（拿起/放下）
    toggleDeviceStatus(deviceId) {
      const device = this.devices.find(d => d.id === deviceId)
      if (device) {
        // 切换状态：NORMAL <-> IN_USE
        device.currentStatus = device.currentStatus === 'NORMAL' ? 'IN_USE' : 'NORMAL'
        device.lastStatusChangeTime = new Date().toISOString()
        console.log(`设备 ${device.name} 状态已切换为: ${device.currentStatus}`)
      }
    }
  }
})