---
title: MC服务器
published: 2025-11-13
updated: 2026-05-12
description: 我的世界简幻欢特化教程
tags:
  - 我的世界
  - 服务器
  - 简幻欢
category: 游戏
pinned: true
slug: MC-JC
series: MC
seriesOrder: 1
image: https://cloudflare-imgbed-6w6.pages.dev/file/blog/Cover/W0efdz0E.webp
---
# [简幻欢 · 我的世界服务器指南 ](https://mc-server-opening-tutorial-html.sooday.dpdns.org/)

> **一站式参考手册**：涵盖服务器注册、Java 版本选择、常用指令，以及 Fabric / Forge / NeoForge 三种服务端的安装与启动配置。

---

## 📌 服务器信息

**简幻欢 - Simpfun • V 4**  
- 🔗 [前往注册](https://simpfun.cn/auth?type=register&code=301013138)  
- 📖 [帮助中心](https://simpfun.cn)
- 🪡 [WinSCP ](https://winscp.net/eng/download.php)

---

## 📚 相关资源

点击下方链接即可跳转至对应的资源页面：

| 资源名称                                                 | 描述                                      |
| :--------------------------------------------------- | :-------------------------------------- |
| [我的世界官方](https://www.minecraft.net/zh-hans/download) | 获取官方正版 MC 客户端，支持全平台版本下载                 |
| [我的世界资源社区](https://www.xyebbs.com/)                  | 综合资源平台，提供模组、整合包、材质包等                    |
| [MC资源站](https://www.getmc.cc)                        | 整合包、模组、服务器资源分享平台                        |
| [CurseForge](https://www.curseforge.com/)            | 开源 MC 模组平台，支持 Fabric / Forge / NeoForge |
| [LittleSkin](https://littleskin.cn/)                 | 第三方皮肤站，支持正版 / 离线账号登录                    |
| [PCL启动器](https://afdian.com/a/LTCat)                 | 多功能启动器，支持多版本切换、模组管理                     |

---

## ☕ Java 版本选择

> 使用对应 MC 版本推荐的 Java 版本，可获得最佳性能和稳定性。

| 适用场景 | 推荐 Java 版本 |
| :--- | :--- |
| 我的世界 **1.20.2 及以上** | `openjdk21` |
| 我的世界 **1.17 ~ 1.20.1** | `openjdk17` |
| 我的世界 **1.16 及以下** | `openjdk8` |

---

## ⌨️ 常用指令

> **使用说明**  
> - 以下指令均为 **服务器控制台指令**（无需斜杠）。  
> - 若在游戏内使用，需要在指令前添加 `/` 符号。  
> - **重要提醒**：使用前请确保拥有管理员权限（`op`），部分指令需要重启服务器才能生效。

| 功能       | 指令                                   | 说明                   |
| :------- | :----------------------------------- | :------------------- |
| 死亡不掉落    | `gamerule keepInventory true`        | 玩家死亡时不会掉落物品和经验       |
| 禁用昼夜更替   | `gamerule doDaylightCycle false`     | 固定游戏时间               |
| 禁用自然生命恢复 | `gamerule naturalRegeneration false` | 玩家无法通过饥饿值恢复生命值       |
| 禁用生物生成   | `gamerule doMobSpawning false`       | 禁止自然生成怪物和动物          |
| 禁用方块掉落   | `gamerule doTileDrops false`         | 破坏方块时不会掉落物品          |
| 开启雷电天气   | `weather thunder`                    | 将天气切换为雷暴天气           |
| 经验       | `experience set 名称 数字 levels`        | 将 [名称] 的经验等级设置为 [数字] |

---

# 🔧 服务端配置详解

以下分别介绍 **Fabric**、**Forge** 和 **NeoForge** 三种服务端的 `start.sh` 配置、下载链接、安装依赖及启动命令。

---

## 1️⃣ Fabric 服务端

### 📄 start.sh 文件内容

> 前面加 `#` 代表注释（不执行），修改配置后需保存并重启服务。

```bash
openjdk8="/usr/bin/jdk/jdk1.8.0_361/bin/java"
openjdk11="/usr/bin/jdk/jdk-11.0.18/bin/java"
openjdk17="/usr/bin/jdk/jdk-17.0.6/bin/java"
openjdk19="/usr/bin/jdk/jdk-19.0.2/bin/java"
openjdk21="/usr/bin/jdk/jdk-21.0.2/bin/java"              

# Fabric服务端安装依赖 
# ${openjdk17} -server -Dfile.encoding=UTF-8 -Duser.language=zh -Duser.country=CN -jar [服务端].jar --installServer

# Fabric服务端启动命令
# ${openjdk17} -Xms1024M -Xmx${SERVER_MEMORY}M -jar [服务端].jar -nogui
```

### 🔗 下载链接

- [Fabric 服务端安装器](https://fabricmc.net/use/installer/)

> **版本说明**：Fabric 提供通用安装器，可选择对应 MC 版本进行安装，体积更小，启动速度更快。

### ⚙️ 安装依赖命令

```bash
${openjdk17} -server -Dfile.encoding=UTF-8 -Duser.language=zh -Duser.country=CN -jar [服务端].jar --installServer
```

**参数说明**：
- `-server`：指定以服务器模式安装  
- `-downloadMinecraft`（隐含）：自动下载对应的 Minecraft 服务端文件  
- `${openjdk17}`：请根据 MC 版本调整为对应的 Java 版本

### 🚀 启动命令

```bash
${openjdk17} -Xms1024M -Xmx${SERVER_MEMORY}M -jar [服务端].jar -nogui
```

**参数说明**：
- `-Xms`：初始内存（建议 `1024M` 或更高）  
- `-Xmx`：最大内存（根据服务器配置调整）  
- `-nogui`：禁用图形界面，适合服务器运行

---

## 2️⃣ Forge 服务端

### 📄 start.sh 文件内容

```bash
openjdk8="/usr/bin/jdk/jdk1.8.0_361/bin/java"
openjdk11="/usr/bin/jdk/jdk-11.0.18/bin/java"
openjdk17="/usr/bin/jdk/jdk-17.0.6/bin/java"
openjdk19="/usr/bin/jdk/jdk-19.0.2/bin/java"
openjdk21="/usr/bin/jdk/jdk-21.0.2/bin/java"

# Forge服务端安装依赖 
# ${openjdk17} -server -Dfile.encoding=UTF-8 -Duser.language=zh -Duser.country=CN -jar [服务端].jar --installServer

# Forge服务端启动命令
# ${openjdk17} -Xms1024M -Xmx${SERVER_MEMORY}M -server @libraries/net/minecraftforge/forge/1.17.1-37.1.1/unix_args.txt "$@" -nogui
```

### 🔗 下载链接

- [Forge 服务端文件](https://files.minecraftforge.net/net/minecraftforge/forge/)

> **版本说明**：Forge 是最主流的 MC 模组加载器，支持海量模组，需选择对应 MC 版本下载安装包。

### ⚙️ 安装依赖命令

```bash
${openjdk17} -server -Dfile.encoding=UTF-8 -Duser.language=zh -Duser.country=CN -jar [服务端].jar --installServer
```

**参数说明**：
- `--installServer`：以服务器模式安装 Forge 依赖  
- `${openjdk17}`：请根据 MC 版本调整为对应的 Java 版本

### 🚀 启动命令

```bash
${openjdk17} -Xms1024M -Xmx${SERVER_MEMORY}M -server @libraries/net/minecraftforge/forge/1.17.1-37.1.1/unix_args.txt "$@" -nogui
```

**参数说明**：
- `-Xms` / `-Xmx`：内存配置（建议同上）  
- `-server`：启用服务器模式优化  
- `"$@"`：传递所有命令行参数给服务端

---

## 3️⃣ NeoForge 服务端

### 📄 start.sh 文件内容

```bash
openjdk8="/usr/bin/jdk/jdk1.8.0_361/bin/java"
openjdk11="/usr/bin/jdk/jdk-11.0.18/bin/java"
openjdk17="/usr/bin/jdk/jdk-17.0.6/bin/java"
openjdk19="/usr/bin/jdk/jdk-19.0.2/bin/java"
openjdk21="/usr/bin/jdk/jdk-21.0.2/bin/java" 

# NeoForge服务端安装依赖
# ${openjdk17} -server -Dfile.encoding=UTF-8 -Duser.language=zh -Duser.country=CN -jar [服务端].jar --installServer

# NeoForge服务端启动命令
# ${openjdk21} -Xms1024M -Xmx${SERVER_MEMORY}M -server @libraries/net/neoforged/neoforge/1.17.1-37.1.1/unix_args.txt "$@" -nogui
```

### 🔗 下载链接

- [NeoForge 官网](https://neoforged.net/)

> **版本说明**：NeoForge 是 Forge 的分支版本，支持 1.20+ 高版本 MC，性能更优，兼容性更好。

### ⚙️ 安装依赖命令

```bash
${openjdk17} -server -Dfile.encoding=UTF-8 -Duser.language=zh -Duser.country=CN -jar [服务端].jar --installServer
```

**参数说明**：
- `--installServer`：以服务器模式安装 NeoForge 依赖  
- `${openjdk17}`：NeoForge 要求最低 **Java 17** 版本

### 🚀 启动命令

```bash
${openjdk21} -Xms1024M -Xmx${SERVER_MEMORY}M -server @libraries/net/neoforged/neoforge/1.17.1-37.1.1/unix_args.txt "$@" -nogui
```

**参数说明**：
- `-Xms` / `-Xmx`：内存配置（建议同上）  
- `-server`：启用服务器模式优化  
- `"$@"`：传递所有命令行参数给服务端