import numpy as np
import matplotlib.pyplot as plt
from mpl_toolkits.mplot3d import Axes3D

# 创建数据
x = np.linspace(-5, 5, 30)
y = np.linspace(-5, 5, 30)
X, Y = np.meshgrid(x, y)
Z = np.exp(-0.05*(X**2 + Y**2)) * (X + Y)

# 绘图
fig = plt.figure(figsize=(5, 5))
ax = fig.add_subplot(111, projection='3d')

# 绘制彩色曲面
surf = ax.plot_surface(X, Y, Z, cmap='jet', edgecolor='k', linewidth=0.5)

# 设置字体大小与加粗
label_font = {'fontsize': 20, 'fontweight': 'bold'}
tick_font_size = 20

# 坐标轴标签
ax.set_xlabel('Factor 1', labelpad=10, **label_font)
ax.set_ylabel('Factor 2', labelpad=10, **label_font)
ax.set_zlabel('Obj', labelpad=10, **label_font)

# 加粗坐标轴刻度
ax.tick_params(axis='both', labelsize=tick_font_size, width=1.5)
ax.tick_params(axis='z', labelsize=tick_font_size, width=1.5)

# 调整坐标轴线条粗细
for axis in [ax.xaxis, ax.yaxis, ax.zaxis]:
    axis.line.set_linewidth(1.5)

# 调整视角
ax.view_init(elev=25, azim=-45)

plt.tight_layout()
plt.show()
