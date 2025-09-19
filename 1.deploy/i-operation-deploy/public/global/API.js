const DEFAULT_URL = APP_GLOBAL.ENV[__ENV__]['DEFAULT'].SERVER_IP + APP_GLOBAL.ENV[__ENV__]['DEFAULT'].SERVER_PATH

APP_GLOBAL.API = {
  BASIS: {
    //基础服务
    'basis-user-login': DEFAULT_URL + '/origin/internal/operation/auth/login',

    'flow-repo-file-list': DEFAULT_URL + '/origin/internal/operation/repo/flow/list',
    'flow-repo-file-load': DEFAULT_URL + '/origin/internal/operation/repo/flow/load',
    'flow-repo-file-unload': DEFAULT_URL + '/origin/internal/operation/repo/flow/unload',
    'flow-repo-file-create': DEFAULT_URL + '/origin/internal/operation/repo/flow/create',
    'flow-repo-file-read': DEFAULT_URL + '/origin/internal/operation/repo/flow/read',
    'flow-repo-file-update': DEFAULT_URL + '/origin/internal/operation/repo/flow/update',

    'bundle-repo-file-count': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/count',
    'bundle-repo-file-list': DEFAULT_URL + '/origin/internal/operation/repo/bundle/file/list',
    'bundle-repo-file-stop': DEFAULT_URL + '/origin/internal/operation/repo/bundle/bundle/stop',
    'bundle-repo-file-start': DEFAULT_URL + '/origin/internal/operation/repo/bundle/bundle/start',
    'bundle-repo-file-update': DEFAULT_URL + '/origin/internal/operation/repo/bundle/bundle/update',
    'bundle-repo-file-uninstall': DEFAULT_URL + '/origin/internal/operation/repo/bundle/bundle/uninstall',
    'bundle-repo-file-install': DEFAULT_URL + '/origin/internal/operation/repo/bundle/bundle/install',
    'bundle-repo-file-upload': DEFAULT_URL + '/origin/internal/operation/repo/bundle/bundle/upload',

    'feature-repo-file-rootdir': DEFAULT_URL + '/origin/internal/operation/repo/feature/file/rootdir',
    'feature-repo-file-count': DEFAULT_URL + '/origin/internal/operation/repo/feature/file/count',
    'feature-repo-file-list': DEFAULT_URL + '/origin/internal/operation/repo/feature/file/list',
    'feature-repo-file-read': DEFAULT_URL + '/origin/internal/operation/repo/feature/file/read',
    'feature-repo-file-save': DEFAULT_URL + '/origin/internal/operation/repo/feature/file/save',
    'feature-repo-file-refresh': DEFAULT_URL + '/origin/internal/operation/repo/feature/repo/refresh',
    'feature-repo-file-regist': DEFAULT_URL + '/origin/internal/operation/repo/feature/repo/register',
    'feature-repo-file-remove': DEFAULT_URL + '/origin/internal/operation/repo/feature/repo/remove',
    'feature-repo-file-install': DEFAULT_URL + '/origin/internal/operation/repo/feature/install',
    'feature-repo-file-uninstall': DEFAULT_URL + '/origin/internal/operation/repo/feature/uninstall',
    'feature-repo-file-stop': DEFAULT_URL + '/origin/internal/operation/repo/feature/stop',
    'feature-repo-file-start': DEFAULT_URL + '/origin/internal/operation/repo/feature/start',
    'feature-repo-file-refresh-all': DEFAULT_URL + '/origin/internal/operation/repo/feature/refresh',
  },
}
