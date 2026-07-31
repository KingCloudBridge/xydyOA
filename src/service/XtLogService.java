package service;

import util.PageBean;

/**
 * 系统业务操作日志
 * @author shiyiyong 2012,09,17
 *
 */
public interface XtLogService {

	/**
	 * 记录日志
	 * @param subSysId	子系统ID
	 * @param moduleId	模块ID
	 * @param desc		日志描述
	 * @param empCode	操作员工CODe
	 * @param level		日志级别
	 * @return
	 */
	public Boolean log(String subSysId, String moduleId, String desc, String empCode, String level);
	
	/**
	 * 获取日志分页
	 * @param empCode	操作员工CODE
	 * @param startTime	日志开始时间
	 * @param endTime	日志结束时间
	 * @param start	
	 * @param limit
	 * @return
	 */
	@SuppressWarnings("unchecked")
	public PageBean list(String empCode, String startTime, String endTime, int start, int limit);
}
