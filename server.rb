require 'webrick'
require 'json'
require 'fileutils'

ROOT_DIR = File.expand_path(__dir__)
PUBLIC_DIR = File.join(ROOT_DIR, 'public')
DATA_DIR = File.join(ROOT_DIR, 'data')
DATA_FILE = File.join(DATA_DIR, 'progress.json')

FileUtils.mkdir_p(DATA_DIR)

DEFAULT_STATE = {
  'completedTasks' => [],
  'customTasks' => [
    { 'id' => 'cust-1', 'track' => 'bandpilot', 'title' => 'Review BandPilot IELTS CDI test UI & bug fixes', 'done' => false },
    { 'id' => 'cust-2', 'track' => 'arabic-dev', 'title' => 'Add one new lesson card to Arabic learning platform', 'done' => false },
    { 'id' => 'cust-3', 'track' => 'arabic-study', 'title' => 'Learn 15 new Arabic words + vowel marks (Harakat)', 'done' => false }
  ],
  'notes' => '',
  'streak' => 1,
  'lastCheckIn' => nil
}

unless File.exist?(DATA_FILE)
  File.write(DATA_FILE, JSON.pretty_generate(DEFAULT_STATE))
end

server = WEBrick::HTTPServer.new(
  Port: 3333,
  BindAddress: '127.0.0.1',
  DocumentRoot: PUBLIC_DIR,
  DirectoryIndex: ['home.html', 'index.html'],
  AccessLog: [],
  Logger: WEBrick::Log.new($stdout, WEBrick::Log::INFO)
)

server.mount_proc '/api/state' do |req, res|
  res['Content-Type'] = 'application/json'
  if req.request_method == 'GET'
    begin
      content = File.read(DATA_FILE)
      JSON.parse(content)
      res.body = content
    rescue StandardError
      File.write(DATA_FILE, JSON.pretty_generate(DEFAULT_STATE))
      res.body = JSON.pretty_generate(DEFAULT_STATE)
    end
  elsif req.request_method == 'POST'
    begin
      payload = JSON.parse(req.body.to_s)
      File.write(DATA_FILE, JSON.pretty_generate(payload))
      res.body = JSON.generate({ 'ok' => true, 'savedAt' => Time.now.utc.iso8601 })
    rescue StandardError => e
      res.status = 400
      res.body = JSON.generate({ 'ok' => false, 'error' => e.message })
    end
  else
    res.status = 405
    res.body = JSON.generate({ 'error' => 'Method not allowed' })
  end
end

trap('INT') { server.shutdown }
puts "Timberline Workspace running at http://127.0.0.1:3333"
server.start
