export const Schema = z.object({
  时间: z.object({
    年份: z.coerce.number().int().prefault(1983),
    月份: z.coerce.number().int().min(1).max(12).prefault(11),
    日期: z.coerce.number().int().min(1).max(31).prefault(6),
    星期: z.string().prefault('星期日'),
    时段: z.string().prefault('白天'),
  }).prefault({}),

  位置: z.object({
    区域: z.string().prefault('霍金斯'),
    地点: z.string().prefault('霍金斯镇'),
    已探明: z.array(z.string()).prefault([]),
  }).prefault({}),

  超能力: z.object({
    拥有: z.boolean().prefault(false),
    类型: z.string().prefault(''),
    能量: z.coerce.number().int().min(0).max(100).prefault(0),
    耗损: z.string().prefault(''),
  }).prefault({}),

  物品: z.record(z.object({
    数量: z.coerce.number().int().prefault(1),
    备注: z.string().prefault(''),
  })).prefault({}),

  装备: z.object({
    武器: z.string().prefault(''),
    载具: z.string().prefault('自行车'),
    其他: z.string().prefault(''),
  }).prefault({}),

  身体状况: z.object({
    状态: z.string().prefault('健康'),
    备注: z.string().prefault(''),
  }).prefault({}),

  金钱: z.coerce.number().int().prefault(0),

  调查: z.object({
    线索: z.record(z.object({
      已发现: z.boolean().prefault(false),
      备注: z.string().prefault(''),
    })).prefault({}),
    异常事件: z.array(z.string()).prefault([]),
    进度: z.string().prefault('尚未展开调查'),
  }).prefault({}),

  威胁: z.object({
    侵蚀度: z.coerce.number().int().min(0).max(100).prefault(0),
    等级: z.string().prefault('平静'),
    已接触实体: z.record(z.object({
      已遭遇: z.boolean().prefault(false),
      备注: z.string().prefault(''),
    })).prefault({}),
  }).prefault({}),

  关系: z.record(z.object({
    信任: z.coerce.number().int().min(0).max(100).prefault(0),
    知情超自然: z.boolean().prefault(false),
    卷入程度: z.string().prefault('未卷入'),
  })).prefault({}),

  组织: z.object({
    实验室关注度: z.coerce.number().int().min(0).max(100).prefault(0),
    军方关注度: z.coerce.number().int().min(0).max(100).prefault(0),
    监视状态: z.string().prefault('无'),
    通缉状态: z.string().prefault('无'),
  }).prefault({}),
});

export type Schema = z.output<typeof Schema>;
