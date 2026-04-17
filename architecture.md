# Pomodoro Timer Webアプリ アーキテクチャ案

## 1. 目的

Flask + HTML/CSS/JavaScript で、拡張しやすく保守しやすい Pomodoro タイマー Webアプリを実装する。

- UIモックの再現を優先して素早く価値を出す
- タイマーの体験品質を保つ（ドリフトしにくい実装）
- 将来の機能追加（履歴、統計、ユーザー設定保存）に耐える

## 2. 設計方針（結論）

1. タイマー制御はクライアント側（JavaScript）で完結させる
2. Flask は画面配信と API 提供に責務を限定する
3. 状態は最初 localStorage で保持し、必要時にサーバ保存へ拡張する
4. CSS はデザイントークンを先に定義し、UIモック再現性を高める

## 3. レイヤー構成と責務

### 3.1 Flask（サーバ）

- ページ配信（テンプレートレンダリング）
- 静的ファイル配信（CSS/JS）
- 設定・履歴 API の提供（段階的導入）

### 3.2 Presentation（HTML/CSS）

- UIモックに沿ったレイアウト・スタイル
- 状態に応じた見た目の切り替え（作業/短休憩/長休憩/停止）
- アクセシビリティ対応（キーボード操作、ARIA、コントラスト）

### 3.3 Domain Logic（JavaScript）

- タイマー状態機械（State Machine）
- 残り時間計算
- 操作イベント処理（開始/停止/再開/スキップ/リセット）
- 単一の描画関数による UI 更新

## 4. 状態機械（State Machine）

### 4.1 状態

- Idle（未開始）
- RunningWork（作業中）
- RunningShortBreak（短休憩）
- RunningLongBreak（長休憩）
- Paused（一時停止）
- CompletedCycle（1サイクル完了）

### 4.2 主な遷移

- Idle -> RunningWork（開始）
- RunningWork -> Paused（一時停止）
- Paused -> RunningWork（再開）
- RunningWork -> RunningShortBreak（作業完了時、長休憩条件未達）
- RunningWork -> RunningLongBreak（作業完了時、長休憩条件達成）
- RunningShortBreak -> RunningWork（休憩完了）
- RunningLongBreak -> RunningWork（長休憩完了）
- 任意状態 -> Idle（リセット）

### 4.3 実装上の注意

- setInterval の減算だけに依存せず、目標時刻との差分で残り秒数を算出する
- これにより、タブ非アクティブ時のタイマーずれを抑制する

## 5. データモデル

### 5.1 設定データ

- workMinutes
- shortBreakMinutes
- longBreakMinutes
- longBreakInterval
- autoStartNext
- soundEnabled

### 5.2 実行時データ

- mode（work / short_break / long_break）
- remainingSeconds
- isRunning
- completedPomodoros
- startedAt（再計算・復元用）

### 5.3 履歴データ（将来拡張）

- startedAt
- endedAt
- mode
- durationSeconds
- interrupted

## 6. API 設計（最小構成）

最初は画面配信のみでも開始可能。将来拡張を見据えて以下を定義する。

- GET /api/settings
  - 設定取得
- PUT /api/settings
  - 設定更新
- POST /api/sessions
  - セッション完了記録（任意）
- GET /api/stats/today
  - 当日統計取得（任意）

補足:
- 秒単位カウント処理は API に依存させない（UX 劣化防止）

## 7. 推奨ディレクトリ構成

作業対象は 1.pomodoro 配下に統一する。

- 1.pomodoro/
  - app.py
  - templates/
    - index.html
  - static/
    - css/
      - style.css
    - js/
      - timer-engine.js
      - timer-controller.js
      - timer-view.js
      - storage.js

## 8. 実装ステップ

1. Flask 初期化とテンプレート/静的配信の土台構築
2. HTML/CSS で UIモックを静的再現
3. JavaScript で開始/停止/リセットの基本動作
4. 状態機械に基づくモード遷移（作業/短休憩/長休憩）
5. localStorage による設定保持
6. 通知音・ブラウザ通知の追加
7. 必要最小限の API を Flask に追加

## 9. テスト方針

### 9.1 単体テスト（JavaScriptロジック）

- 状態遷移の妥当性
- 残り秒数計算
- 長休憩判定

### 9.2 結合テスト

- ボタン操作から UI 反映まで
- リロード後の状態・設定復元

### 9.3 手動確認

- バックグラウンド復帰時の残り時間整合
- 連打操作時の安定性
- モバイル表示の崩れ有無

## 10. 将来拡張

- ユーザー認証とサーバ永続化
- 週次/月次の集中時間レポート
- タスク管理との連携
- PWA 化（オフライン対応、ホーム画面追加）
