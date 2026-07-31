package dao;

import util.PageBean;

/**
 * 系统业务操作日志
 * @author fangshaolei 2012,09,17
 *
 */
public interface XtLogDao {
	
	/**
	 * 保存日志
	 * @param logId		日志Id
	 * @param subSysId	子系统Id
	 * @param moduleId	模块Id
	 * @param desc		日志描述
	 * @param empCode	操作员工Code
	 * @param level		日志级别
	 * @return
	 */
	public Boolean save(Integer logId, String subSysId, String moduleId, String desc, String empCode, String level);

	/**
	 * 按条件获取日志分页
	 * @param empCode		员工代码
	 * @param startTime		开始时间
	 * @param endTime		结束时间
	 * @param start
	 * @param limit
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean list(String empCode, String startTime, String endTime, int start, int limit);
}
